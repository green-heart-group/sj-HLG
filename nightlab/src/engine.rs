use crate::corridor::Corridor;
use crate::game::*;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value as V};
use std::{
    fs,
    path::PathBuf,
    time::{SystemTime, UNIX_EPOCH},
};
#[derive(Clone, Serialize, Deserialize)]
pub struct Run {
    pub b: Build,
    pub gear: usize,
    pub pos: usize,
    pub g: Option<Game>,
    #[serde(default)]
    pub cries: Cues,
    #[serde(default)]
    pub road: Corridor,
}
#[derive(Default, Clone, Serialize, Deserialize)]
pub struct Cues {
    pub spotted: bool,
    pub grab: i32,
    pub cutoff: i32,
    pub last_dark: i32,
}
impl Cues {
    pub fn update(&mut self, g: &Game, act: Act, seen: bool) -> Option<u8> {
        if act == Act::Blackout {
            self.last_dark = g.turn;
        }
        if g.fx == Fx::Flame && g.turn >= self.cutoff {
            return {
                self.cutoff = g.turn + 2;
                Some(2)
            };
        }
        if g.daze > 0 || g.phase == Phase::Done {
            return None;
        }
        if g.phase == Phase::Catch && (self.grab == 0 || g.turn >= self.grab + 2) {
            self.spotted = true;
            self.grab = g.turn;
            return Some(1);
        }
        if g.phase == Phase::Shout {
            return Some(0);
        }
        if !self.spotted && !seen && g.seen {
            self.spotted = true;
            return Some(0);
        }
        None
    }
}
fn base_cry() -> u8 {
    78
}
#[derive(Clone, Serialize, Deserialize)]
pub struct Save {
    pub vol: u8,
    #[serde(default = "base_cry")]
    pub scream: u8,
    pub reduce: bool,
    pub detail: u8,
    pub run: Option<Run>,
    pub last: Build,
    pub ends: [u32; 6],
    pub best: i32,
}
impl Default for Save {
    fn default() -> Self {
        Save {
            vol: 55,
            scream: 78,
            reduce: false,
            detail: 1,
            run: None,
            last: Build::default(),
            ends: [0; 6],
            best: 0,
        }
    }
}
pub struct Engine {
    pub file: Option<PathBuf>,
    pub data: Save,
    pub draft: Build,
    pub screen: &'static str,
    pub seed: u64,
    pub seq: usize,
    pub failed: bool,
    pub recovered: bool,
    pub effects: Vec<Fx>,
}
impl Engine {
    pub fn new(file: Option<PathBuf>) -> Self {
        let mut file = file;
        let decode = |buf: &[u8]| {
            serde_json::from_slice::<Save>(buf).ok().filter(|v| {
                v.vol <= 100
                    && v.scream <= 100
                    && v.detail <= 2
                    && v.last.valid()
                    && v.run.as_ref().is_none_or(|r| {
                        r.b.valid()
                            && r.gear < 4
                            && r.pos < 5
                            && r.road.valid()
                            && r.g.as_ref().is_none_or(|g| g.valid())
                    })
            })
        };
        let mut recovered = false;
        let mut failed = false;
        let mut d = Save::default();
        if let Some(path) = file.as_ref() {
            match fs::read(path) {
                Ok(bytes) => {
                    if let Some(s) = decode(&bytes) {
                        d = s
                    } else {
                        let stamp = SystemTime::now()
                            .duration_since(UNIX_EPOCH)
                            .unwrap_or_default()
                            .as_nanos();
                        let backup = path.with_extension(format!("{}.unreadable.json", stamp));
                        if fs::write(&backup, &bytes).is_err() {
                            failed = true
                        }
                        recovered = true;
                        if let Some(s) = fs::read(path.with_extension("json.bak"))
                            .ok()
                            .and_then(|v| decode(&v))
                        {
                            d = s
                        }
                    }
                }
                Err(e) if e.kind() != std::io::ErrorKind::NotFound => failed = true,
                _ => {}
            }
        }
        if failed {
            file = None
        }
        Self {
            draft: d.last.clone(),
            file,
            data: d,
            screen: "title",
            seed: SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .unwrap_or_default()
                .as_nanos() as u64,
            seq: 0,
            failed,
            recovered,
            effects: vec![],
        }
    }
    fn save(&mut self) {
        if let Some(path) = &self.file {
            self.failed = (|| -> std::io::Result<()> {
                fs::create_dir_all(path.parent().unwrap())?;
                let temp = path.with_extension(format!("{}.tmp", std::process::id()));
                if let Ok(old) = fs::read(path) {
                    if serde_json::from_slice::<Save>(&old).is_ok() && !self.recovered {
                        fs::write(&temp, old)?;
                        fs::rename(&temp, path.with_extension("json.bak"))?;
                    }
                }
                fs::write(&temp, serde_json::to_vec(&self.data)?)?;
                fs::rename(temp, path)
            })()
            .is_err();
            if !self.failed {
                self.recovered = false
            }
        }
    }
    fn map(&mut self, b: Build) {
        self.seed = self.seed.wrapping_add(7919);
        self.data.last = b.clone();
        self.data.run = Some(Run {
            b,
            pos: 0,
            gear: 0,
            g: None,
            cries: Cues::default(),
            road: Corridor::new(self.seed),
        });
        self.screen = "map";
        self.effects.push(Fx::Bell);
    }
    fn enter(&mut self, careful: bool) -> Option<u8> {
        self.seed = self
            .seed
            .wrapping_mul(6364136223846793005)
            .wrapping_add(1442695040888963407);
        if let Some(r) = self.data.run.as_mut() {
            r.pos = 4;
            r.cries = Cues::default();
            let mut g = Game::new(r.b.clone(), r.gear, self.seed);
            let alert = r.road.cross(&mut g, careful);
            r.cries.spotted = g.seen;
            r.g = Some(g);
            self.screen = "lab";
            self.effects
                .extend([Fx::Die, Fx::Latch, Fx::Whisper, Fx::Bell]);
            if alert {
                return Some(0);
            }
        }
        None
    }
    pub fn stage(&self) -> u8 {
        match self.screen {
            "map" => 1,
            "result" => 5,
            "lab" => {
                let r = self.data.run.as_ref().unwrap();
                let g = r.g.as_ref().unwrap();
                if r.cries.last_dark == g.turn {
                    4
                } else if g.daze == 0
                    && matches!(
                        g.phase,
                        Phase::Teacher | Phase::Catch | Phase::Follow | Phase::Shout
                    )
                {
                    3
                } else {
                    2
                }
            }
            _ => 0,
        }
    }
    pub fn resume(&self) -> bool {
        self.data
            .run
            .as_ref()
            .is_some_and(|r| r.g.as_ref().is_none_or(|g| g.phase != Phase::Done))
    }
    pub fn room(&self) -> u8 {
        if self.screen != "lab" {
            0
        } else if self
            .data
            .run
            .as_ref()
            .and_then(|r| r.g.as_ref())
            .is_some_and(|g| g.seen)
        {
            2
        } else {
            1
        }
    }
    pub fn handle(&mut self, command: &V) -> V {
        let cmd = command["cmd"].as_str().unwrap_or("");
        let p = command["p"].as_u64().unwrap_or(0) as usize;
        let mut changes = false;
        let mut reason = "";
        let mut effect = None;
        let mut fresh = false;
        let mut action = None;
        let mut scream = None;
        let mut escort = false;
        if command["seq"]
            .as_u64()
            .is_some_and(|v| v != self.seq as u64)
            && matches!(cmd, "act" | "pick" | "listen" | "enter" | "retry")
        {
            return self.state("slow", None, None, false, "");
        }
        match cmd {
            "init" => {}
            "title" => {
                self.screen = "title";
                self.draft = self.data.last.clone();
            }
            "start" => {
                self.screen = "build";
                self.draft = self.data.last.clone();
            }
            "resume" if self.resume() => {
                self.screen = if self.data.run.as_ref().unwrap().g.is_some() {
                    "lab"
                } else {
                    "map"
                };
            }
            "style" if p < 7 => {
                let mut v = Build::new(p);
                v.hard = self.draft.hard;
                v.nightmare = self.draft.nightmare;
                v.avatar = self.draft.avatar;
                self.draft = v;
            }
            "face" => self.draft.avatar ^= 1,
            "preset" => self.draft.auto(),
            "edit" if p < 7 => {
                let by = if command["q"].as_i64().unwrap_or(1) > 0 {
                    1
                } else {
                    -1
                };
                if by == 1 && self.draft.left() == 0 {
                    reason = "先减去一点，再加到别的属性。"
                } else {
                    self.draft.edit(p, by);
                }
            }
            "perk" if p < 14 => {
                if !self.draft.toggle(p) {
                    reason = "这项属性的容量不够，请先卸下同类特长。"
                }
            }
            "difficulty" if p < 3 && self.screen == "build" => {
                self.draft.hard = p > 0;
                self.draft.nightmare = p == 2;
            }
            "hard" => {
                let b = &mut self.draft;
                if b.nightmare {
                    b.hard = false;
                    b.nightmare = false
                } else if b.hard {
                    b.nightmare = true
                } else {
                    b.hard = true
                }
            }
            "go" if self.screen == "build" => {
                if !self.draft.valid() {
                    reason = "还有未分配的属性点。"
                } else {
                    self.map(self.draft.clone());
                    changes = true;
                }
            }
            "again" if self.data.run.is_some() => {
                self.map(self.data.last.clone());
                changes = true;
            }
            "node" if self.screen == "map" && p < 5 => {
                self.data.run.as_mut().unwrap().pos = p;
                self.effects.push(Fx::Walk);
                changes = true;
            }
            "pick" if self.screen == "map" => {
                let r = self.data.run.as_mut().unwrap();
                if (1..4).contains(&r.pos) && r.gear != r.pos {
                    let rolled = r.road.attempt(&r.b, r.pos);
                    if rolled {
                        self.effects.push(Fx::Die);
                        self.effects.push(if r.road.gear_roll[r.pos] == 1 {
                            Fx::Latch
                        } else {
                            Fx::Clang
                        })
                    }
                    r.gear = r.pos;
                    changes = true;
                }
            }
            "listen" if self.screen == "map" => {
                let r = self.data.run.as_mut().unwrap();
                if r.pos == 4 && r.road.attempt(&r.b, 4) {
                    self.effects.extend([
                        Fx::Die,
                        if r.road.listen == 1 {
                            Fx::Whisper
                        } else {
                            Fx::Knock
                        },
                    ]);
                    changes = true;
                }
            }
            "enter" if self.screen == "map" && self.data.run.as_ref().unwrap().pos == 4 => {
                scream = self.enter(p == 1);
                changes = true;
            }
            "retry" if self.data.run.is_some() => {
                scream = self.enter(false);
                changes = true;
            }
            "volume" if p <= 100 => {
                self.data.vol = p as u8;
                changes = true;
            }
            "cry" if p <= 100 => {
                self.data.scream = p as u8;
                changes = true;
            }
            "reduce" => {
                self.data.reduce = !self.data.reduce;
                changes = true;
            }
            "detail" if p < 3 => {
                self.data.detail = p as u8;
                changes = true;
            }
            "act" if self.screen == "lab" => {
                let r = self.data.run.as_mut().unwrap();
                let g = r.g.as_mut().unwrap();
                let before = g.turn;
                let seen = g.seen;
                let prior = g.watch.loops;
                let prev_shock = g.watch.shocks;
                if let Ok(a) = serde_json::from_value::<Act>(command["act"].clone()) {
                    if g.act_mode(a, command["stealth"].as_bool().unwrap_or(false)) {
                        action = Some(a);
                        fresh = g.turn != before;
                        changes = true;
                        effect = Some(g.fx);
                        scream = r.cries.update(g, a, seen);
                        escort = g.pool == 1
                            && matches!(
                                a,
                                Act::Hook
                                    | Act::Retry
                                    | Act::Dive
                                    | Act::Go(_)
                                    | Act::Open
                                    | Act::Duck(_)
                                    | Act::Follow
                                    | Act::Leave
                            );
                        if g.watch.loops != prior {
                            r.cries = Cues {
                                spotted: g.seen,
                                ..Cues::default()
                            };
                            fresh = false;
                            self.effects.extend([Fx::Latch, Fx::Whisper, Fx::Bell]);
                            scream = None;
                        } else if g.watch.shocks > prev_shock {
                            self.effects.push(Fx::Knock)
                        }
                        if a == Act::End {
                            self.effects.push(Fx::Seal);
                            if g.daze == 0 && g.foot {
                                self.effects.push(Fx::Foot);
                            }
                        }
                        if fresh {
                            self.effects.push(Fx::Bell);
                            if g.fx != Fx::Draw {
                                self.effects.push(Fx::Draw)
                            }
                        }
                        if (g.die > 0 || g.watch.test.is_some()) && g.fx != Fx::Die {
                            self.effects.push(Fx::Die)
                        }
                        self.effects.push(g.fx);
                        if g.phase == Phase::Done {
                            let n = g.result as usize - 1;
                            self.data.ends[n] = self.data.ends[n].saturating_add(1);
                            self.data.best = self.data.best.max(g.score);
                            self.screen = "result";
                        }
                    } else {
                        reason = "刚才那步不能执行，请重新选牌。";
                    }
                }
            }
            _ => {}
        }
        if self.effects.is_empty() && cmd != "init" && cmd != "volume" {
            self.effects.push(Fx::Tap)
        }
        if changes {
            self.save()
        }
        self.seq += 1;
        let mut s = self.state(cmd, effect, action, fresh, reason);
        s["cry"] = json!(scream);
        s["escort"] = json!(escort);
        s
    }
    pub fn state(&self, cmd: &str, fx: Option<Fx>, act: Option<Act>, fresh: bool, msg: &str) -> V {
        let b = if self.screen == "build" {
            &self.draft
        } else {
            &self.data.last
        };
        let run = self.data.run.as_ref();
        let mut v = json!({"screen":self.screen,"seq":self.seq,"cmd":cmd,"msg":msg,"act":act,"fx":fx,"fresh":fresh,"resume":self.resume(),"writeErr":self.failed,"restoredSave":self.recovered&&cmd=="init",
 "cryVol":self.data.scream,"lightsOut":self.stage()==4,
 "vol":self.data.vol,"reduce":self.data.reduce,"detail":self.data.detail,"b":b,"bname":b.name(),"cards":b.actions(),"points":b.left(),"max":[b.maxhp(),b.maxsp(),b.maxmind()],"limit":b.limit(),"apMax":b.budget(),"difficulty":b.difficulty(),"best":self.data.best,"ends":self.data.ends,
 "gear":run.map(|r|r.gear).unwrap_or(0),"node":run.map(|r|r.pos).unwrap_or(0)});
        if cmd == "init" {
            v["defs"] = json!({"names":NAMES,"bios":BIOS,"sk":SKILLS,"perks":PERKS,"tc":TACT,"cards":CARDS,"sub":CARD_DESC,"sites":SITES,"places":PLACES,"desc":PLACE_DESC,"goods":GOODS,"stories":(1u8..=6).map(|n|[Game::ending_name(n),Game::ending_text(n)]).collect::<Vec<_>>()});
        }
        if self.screen == "map" {
            let r = run.unwrap();
            v["road"] = r.road.view(&r.b, r.pos);
        }
        if matches!(self.screen, "result" | "lab") {
            let g = run.unwrap().g.as_ref().unwrap();
            v["g"] = json!(g);
            v["offers"] = json!(g.offer_json());
            v["limit"] = json!(g.limit());
            v["threshold"] = json!(g.threshold());
            v["canPush"] = json!(g.can_push());
            v["read"] = json!(g.read_intent());
            v["hint"] = json!(g.tip());
            v["intent"] = json!(g.status());
            v["outlook"] = json!(g.outlook());
            v["valid"] = json!((0..g.t.len()).map(|i| g.trick_valid(i)).collect::<Vec<_>>());
            v["endname"] = json!(g.result_name());
            v["ending"] = json!(g.ending());
            v["odds"] = json!(g.odds());
            v["left"] = json!(g.left());
        }
        v
    }
}
#[cfg(test)]
mod disk_checks {
    use super::*;
    struct Temp(PathBuf);
    impl Temp {
        fn new() -> Self {
            // Some Windows timers return the same timestamp to parallel tests.
            use std::sync::atomic::{AtomicU64, Ordering};
            static NEXT: AtomicU64 = AtomicU64::new(0);
            let stamp = SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .unwrap()
                .as_nanos();
            let seq = NEXT.fetch_add(1, Ordering::Relaxed);
            let dir = std::env::temp_dir()
                .join(format!("hlg-release-{}-{stamp}-{seq}", std::process::id()));
            fs::create_dir(&dir).unwrap();
            Self(dir)
        }
        fn file(&self) -> PathBuf {
            self.0.join("class.json")
        }
        fn open(&self) -> Engine {
            Engine::new(Some(self.file()))
        }
    }
    impl Drop for Temp {
        fn drop(&mut self) {
            if self.0.parent() == Some(std::env::temp_dir().as_path()) {
                for entry in fs::read_dir(&self.0).unwrap().flatten() {
                    if entry.file_type().unwrap().is_file() {
                        let _ = fs::remove_file(entry.path());
                    }
                }
                let _ = fs::remove_dir(&self.0);
            }
        }
    }
    #[test]
    fn reaction_survives_reload_and_stale_actions_do_nothing() {
        let disk = Temp::new();
        let mut e = disk.open();
        for cmd in ["start", "go", "node", "enter"] {
            e.handle(&json!({"cmd":cmd,"p":if cmd=="node"{4}else{0}}));
        }
        let mut s = V::Null;
        for a in [Act::Go(1), Act::End, Act::Tick] {
            s = e.handle(&json!({"cmd":"act","act":a}));
        }
        assert_eq!(s["g"]["phase"], "Catch");
        assert_eq!(s["cry"], 1);
        let mut loaded = disk.open();
        assert!(loaded.resume());
        let v = loaded.handle(&json!({"cmd":"resume"}));
        for k in ["g", "offers", "outlook", "hint"] {
            assert_eq!(s[k], v[k]);
        }
        assert!(v["cry"].is_null());
        let stale = loaded.handle(&json!({"cmd":"act","act":"Take","seq":0}));
        assert_eq!(stale["cmd"], "slow");
        assert_eq!(s["g"], stale["g"]);
        let after = loaded.handle(&json!({"cmd":"act","act":"Light","seq":v["seq"]}));
        assert_eq!(after["g"]["daze"], 3);
        assert_eq!(after["cry"], 2);
        let blocked = loaded.handle(&json!({"cmd":"act","act":"Tick","seq":v["seq"]}));
        assert_eq!(blocked["g"], after["g"]);
        let mut again = disk.open();
        let check = again.handle(&json!({"cmd":"resume"}));
        assert_eq!(check["g"], after["g"]);
        assert_eq!(
            again.handle(&json!({"cmd":"act","act":"Tick"}))["g"]["daze"],
            2
        );
    }
    #[test]
    fn damaged_save_preserves_previous_good_progress() {
        let disk = Temp::new();
        let mut e = disk.open();
        for cmd in ["start", "go", "node", "enter"] {
            e.handle(&json!({"cmd":cmd,"p":if cmd=="node"{4}else{0}}));
        }
        let orig = fs::read(disk.file()).unwrap();
        e.handle(&json!({"cmd":"volume","p":42}));
        assert_eq!(
            orig,
            fs::read(disk.file().with_extension("json.bak")).unwrap()
        );
        fs::write(disk.file(), b"truncated test").unwrap();
        let mut loaded = disk.open();
        assert!(loaded.recovered && loaded.resume());
        assert_eq!(loaded.handle(&json!({"cmd":"resume"}))["g"]["turn"], 1);
        loaded.handle(&json!({"cmd":"cry","p":41}));
        assert_eq!(disk.open().data.scream, 41);
        assert!(fs::read_dir(&disk.0)
            .unwrap()
            .flatten()
            .any(|f| fs::read(f.path()).ok().as_deref() == Some(b"truncated test")));
    }
    #[test]
    fn independent_editor_cannot_rewind_external_changes() {
        let dir = Temp::new();
        let edit = |a: &str, b: &str| {
            crate::textstore::handle(
                &dir.0,
                &json!({"p":"save","entries":{"gear.rod":a},"expected":{"gear.rod":b}}),
            )
        };
        assert_eq!(edit("first", "")["ok"], true);
        assert_eq!(edit("second", "first")["ok"], true);
        assert_eq!(edit("third", "first")["ok"], false);
        assert_eq!(
            crate::textstore::handle(&dir.0, &json!({"p":"load"}))["entries"]["gear.rod"],
            "second"
        );
        assert!(!dir.file().exists());
    }
}
