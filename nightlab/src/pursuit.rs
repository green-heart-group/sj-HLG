//! Noise, concealment and attention use the same preview and resolution code.
use super::*;

#[derive(Clone, Debug, Default, Deserialize, Serialize, PartialEq, Eq)]
#[serde(default)]
pub struct Watch {
    pub anger: u8,
    pub stress: u8,
    pub pushed: bool,
    pub sealed: bool,
    pub signed: bool,
    pub departed: bool,
    pub returned: bool,
    pub ash: bool,
    pub loops: u32,
    pub echo: u8,
    pub about_to_enter: bool,
    pub wet: u8,
    pub spent_lamp: bool,
    pub why_stress: String,
    pub shocks: u8,
    pub hidden: bool,
    pub listened: bool,
    pub probed: bool,
    pub failures: u8,
    pub cause: String,
    pub test: Option<CheckResult>,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq, Eq)]
pub struct CheckResult {
    pub label: String,
    pub roll: u8,
    pub pct: u8,
    pub ok: bool,
    pub note: String,
}
impl CheckResult {
    pub fn line(&self) -> String {
        format!(
            "{}  D100 {} {} {}　{}",
            self.label,
            self.roll,
            if self.ok { "≤" } else { ">" },
            self.pct,
            self.note
        )
    }
}
#[derive(Clone, Debug, Serialize)]
pub struct Plan {
    pub label: &'static str,
    pub pct: u8,
    pub search: Option<u8>,
    pub why: String,
    pub perk: String,
    pub cost: u8,
}
impl Plan {
    pub fn roll(&self, d: u8, note: &str) -> CheckResult {
        CheckResult {
            label: self.label.into(),
            roll: d,
            pct: self.pct,
            ok: d <= self.pct,
            note: note.into(),
        }
    }
}
fn clue(a: Act) -> u8 {
    match a {
        Act::Notice => 1,
        Act::Study => 2,
        Act::Identify => 4,
        Act::Tie => 8,
        _ => 0,
    }
}
fn stealthy(a: Act) -> bool {
    matches!(
        a,
        Act::Go(_)
            | Act::Hide
            | Act::Study
            | Act::Notice
            | Act::GetBook
            | Act::GetClip
            | Act::Identify
            | Act::Tie
            | Act::Hook
            | Act::Open
            | Act::Drink
    )
}
fn exposed(a: Act) -> bool {
    matches!(
        a,
        Act::Light
            | Act::Provoke
            | Act::Block
            | Act::Power
            | Act::Blackout
            | Act::Submit
            | Act::Dive
            | Act::Spare
            | Act::Bait
            | Act::Excuse
    )
}
impl Game {
    pub fn hunting(&self) -> bool {
        self.seen && self.daze == 0
    }
    pub fn pressured(&self) -> bool {
        self.hunting() && !self.watch.hidden
    }
    pub fn attack_faces(&self) -> i32 {
        if self.watch.anger >= 5 {
            12
        } else {
            10
        }
    }
    pub fn shout_loss(&self) -> i32 {
        if self.watch.anger >= 5 {
            2
        } else {
            1
        }
    }
    pub fn can_shout(&self) -> bool {
        self.pressured()
            && self.hand
            && self.watch.anger >= 2
            && self.watch.probed
            && !self.together()
    }
    pub fn rush(&self) -> bool {
        self.pressured() && self.watch.anger >= 4 && self.pos.abs_diff(self.wxh) > 1
    }
    pub fn in_cover(&self, a: Act) -> bool {
        self.watch.hidden && stealthy(a) && !matches!(a, Act::Go(_) | Act::Hide)
    }
    pub fn retry_clue(&self, a: Act) -> bool {
        self.watch.failures & clue(a) != 0
    }
    pub fn can_sneak(&self, a: Act) -> bool {
        self.phase == Phase::Play
            && stealthy(a)
            && self.watch.wet == 0
            && self.sp > 1
            && !self.in_cover(a)
            && self.daze == 0
    }
    pub fn anger(&mut self, by: i8, reason: &str) {
        let before = self.watch.anger;
        self.watch.anger = (before as i16 + by as i16).clamp(0, 6) as u8;
        if before != self.watch.anger {
            let delta = self.watch.anger as i8 - before as i8;
            self.watch.cause = format!("{}　怒气 {:+}", reason, delta);
            self.log.push(format!(
                "第 {} 轮   {}。当前 {}/6。",
                self.turn, self.watch.cause, self.watch.anger
            ));
            if self.log.len() > 90 {
                self.log.remove(0);
            }
        }
    }
    pub(crate) fn raise(&mut self, reason: &str, by: i8) {
        self.watch.hidden = false;
        self.spot();
        self.anger(by, reason);
    }
    pub fn tension_penalty(&self) -> i32 {
        if self.watch.stress >= 4 {
            10
        } else {
            0
        }
    }
    pub fn stress(&mut self, delta: i8, cause: &str) {
        let old = self.watch.stress;
        let n = (old as i16 + delta as i16).clamp(0, 6) as u8;
        if n == old {
            return;
        }
        self.watch.stress = n;
        let actual = n as i8 - old as i8;
        self.watch.why_stress = format!("{}　压力 {:+}", cause, actual);
        let mut line = self.watch.why_stress.clone();
        if n >= 6 {
            self.watch.shocks = self.watch.shocks.saturating_add(1);
            self.mind = (self.mind - 2).max(0);
            self.watch.stress = 2;
            line.push_str("。恐慌！理智 −2，压力回落到 2。");
            self.watch.why_stress = "恐慌　理智 −2".into();
        }
        self.log.push(format!("第 {} 轮   {}", self.turn, line));
        if self.log.len() > 90 {
            self.log.remove(0);
        }
    }
    pub fn can_push(&self) -> bool {
        self.phase == Phase::Play
            && self.ap < self.b.budget()
            && self.sp > 2
            && !self.tech
            && !self.watch.pushed
            && !self.t.is_empty()
    }
    pub fn can_pay(&self) -> bool {
        self.ap > 0
    }
    pub(super) fn check_panic(&mut self) {
        if self.phase != Phase::Done && self.mind <= 0 {
            self.say("喊声盖过了下课铃。恐慌吞没了我。");
            self.outcome(6)
        }
    }
    pub(super) fn end_pressure(&mut self) {
        if self.watch.wet > 0 {
            self.watch.wet -= 1;
        }
        if self.daze == 0 {
            if self.turn >= 2 && !self.seen {
                self.spot();
                self.anger(1, "晚自习第二遍点名");
                self.log.push(format!(
                    "第 {} 轮   第二遍点名。主任记住了我的脚步，从此一直跟踪。",
                    self.turn
                ));
            }
            if self.pressured() {
                self.anger(1, "追逐延长");
                if self.together() || self.pool == 1 && !self.watch.sealed {
                    self.stress(
                        1,
                        if self.pool == 1 && !self.watch.sealed {
                            "掌心的水滴"
                        } else {
                            "被近身盯住"
                        },
                    )
                }
            }
        }
        if self.ap > 0 {
            self.stress(-1, "留下行动余力")
        }
    }
    fn investigation(&self, a: Act, silent: bool) -> Option<Plan> {
        if clue(a) == 0 || !self.pressured() || self.retry_clue(a) {
            return None;
        }
        let [_, p, _, _, i, _, l] = self.b.a.map(i32::from);
        let mut bonus = 0;
        let mut perks = vec![];
        for (k, points) in [(3, 15), (2, 20), (8, 10), (6, 15), (13, 8)] {
            if self.b.has(k)
                && match k {
                    8 | 2 => matches!(a, Act::Study | Act::Tie),
                    6 => matches!(a, Act::Notice | Act::Identify),
                    _ => true,
                }
            {
                bonus += points;
                perks.push(format!("{}+{}", PERKS[k].0, points));
            }
        }
        let heat = i32::from(self.watch.anger) * 4;
        let close = if self.together() { 8 } else { 0 };
        let calm = if silent { 12 } else { 0 };
        let pct = (43 + p * 5 + i * 3 + l * 2 + bonus - heat - close + calm
            - self.tension_penalty())
        .clamp(24, if silent { 98 } else { 96 }) as u8;
        Some(Plan {
            label: "受压调查",
            pct,
            search: None,
            why: format!(
                "43＋洞察{}＋才智{}＋运气{}－怒气{}{}",
                p * 5,
                i * 3,
                l * 2,
                heat,
                if close > 0 { "－近身8" } else { "" }
            ),
            perk: perks.join("、"),
            cost: 0,
        })
    }
    pub fn check_plan(&self, a: Act, silent: bool) -> Option<Plan> {
        if self.phase != Phase::Play {
            return None;
        }
        let quiet = silent || a == Act::Hide;
        if !quiet {
            return self.investigation(a, false);
        }
        if !self.can_sneak(a) {
            return None;
        }
        let [_, p, _, _, _, ag, l] = self.b.a.map(i32::from);
        let moving = matches!(a, Act::Go(_));
        let target = match a {
            Act::Go(d) => d,
            _ => self.pos,
        };
        let near = if target == self.wxh {
            12
        } else if self.together() {
            6
        } else {
            0
        };
        let heat = i32::from(self.watch.anger) * 3;
        let mut bonus = 0;
        let mut perks = vec![];
        for (k, points, active) in [
            (11, 10, moving),
            (10, 12, moving),
            (9, 10, !moving),
            (4, 10, !moving),
            (1, 7, !moving),
        ] {
            if active && self.b.has(k) {
                bonus += points;
                perks.push(format!("{}+{}", PERKS[k].0, points))
            }
        }
        if self.quiet {
            bonus += 25;
            perks.push("屏息+25".into())
        }
        let pct = (33 + ag * 7 + p * 3 + l * 2 + bonus - near - heat - self.tension_penalty())
            .clamp(20, 97) as u8;
        let other = self.investigation(a, true);
        let search = other.as_ref().map(|plan| plan.pct.max(pct));
        if let Some(plan) = other {
            if !plan.perk.is_empty() {
                perks.push(format!("调查另计{}", plan.perk))
            }
        }
        Some(Plan {
            label: if a == Act::Hide {
                "藏身"
            } else if moving {
                "潜行移动"
            } else {
                "潜行动作"
            },
            pct,
            search,
            cost: 1,
            why: format!(
                "33＋敏捷{}＋洞察{}＋运气{}－怒气{}－距离{}",
                ag * 7,
                p * 3,
                l * 2,
                heat,
                near
            ),
            perk: perks.join("、"),
        })
    }
    /// An announced cost has already been paid. Return false if an investigation
    /// consumed its card but failed. A quiet search always uses ONE percentile die.
    pub(super) fn prepare(&mut self, a: Act, silent: bool) -> bool {
        self.watch.test = None;
        if self.phase != Phase::Play || matches!(a, Act::End | Act::Tick) {
            return true;
        }
        if a == Act::Notice && !self.watch.departed {
            self.watch.signed = true;
        }
        if a == Act::Light {
            self.watch.ash = true;
        }
        let inspect = clue(a) != 0;
        let was_covered = self.in_cover(a);
        let plan = self.check_plan(a, silent);
        if let Some(t) = plan {
            let d = self.roll(100) as u8;
            let ok = d <= t.pct;
            let search_failed = inspect
                && if t.cost > 0 {
                    t.search.is_some_and(|p| d > p)
                } else {
                    !ok
                };
            let note = if t.cost > 0 {
                self.sp -= 1;
                if ok {
                    self.watch.hidden = true;
                    self.anger(-1, "隐去脚步");
                    self.stress(-1, "藏进阴影");
                    "隐蔽成功，体力 −1".to_owned()
                } else {
                    self.raise("潜行失手", 1);
                    self.stress(1, "潜行失手");
                    if search_failed {
                        "露出行踪，调查失败".to_owned()
                    } else if inspect {
                        "被发现，仍取得线索".to_owned()
                    } else if a == Act::Hide {
                        "未能躲开，体力 −1".to_owned()
                    } else {
                        "发出响动，体力 −1".to_owned()
                    }
                }
            } else if search_failed {
                self.anger(1, "调查失手");
                self.stress(1, "线索模糊");
                "调查失败，已记住位置".to_owned()
            } else {
                "调查成功".to_owned()
            };
            let mut result = t.roll(d, &note);
            if let Some(rate) = t.search {
                result.note = format!("{}，调查线 {}%", note, rate);
            }
            if self.mind == 0 {
                self.say(result.line());
                self.watch.test = Some(result);
                self.check_panic();
                return false;
            }
            if search_failed {
                self.watch.failures |= clue(a);
                self.watch.probed = true;
                let progress = if a == Act::Notice && self.watch.signed {
                    "签名留在纸上，巡向没看清。"
                } else {
                    ""
                };
                self.say(format!(
                    "{}。{}再次调查同一处必成。",
                    result.line(),
                    progress
                ));
                self.fx = Fx::Die;
                self.watch.test = Some(result);
                return false;
            }
            if self.seen && !self.watch.hidden {
                self.last_seen = self.pos
            }
            self.say(result.line());
            self.watch.test = Some(result);
        } else if matches!(a, Act::Go(_)) {
            self.watch.hidden = self.watch.about_to_enter
                || self.quiet && self.daze == 0 && self.seen && self.watch.wet == 0;
        } else if exposed(a) && self.watch.hidden {
            self.watch.hidden = false;
            if self.daze == 0 && (self.seen || self.together()) {
                self.spot()
            }
        }
        if matches!(a, Act::Go(_)) || exposed(a) {
            self.watch.about_to_enter = false;
        }
        if inspect {
            self.watch.failures &= !clue(a);
            if self.pressured() && !was_covered {
                self.watch.probed = true
            }
        }
        true
    }
    pub(super) fn agitate(&mut self, a: Act) {
        match a {
            Act::Bait => self.raise("拿废夹试探", 1),
            Act::Provoke => self.raise("敲响搪瓷盘", 2),
            Act::Light if self.fx == Fx::Clang => self.raise("当面划火柴", 1),
            Act::Light if self.fx == Fx::Flame => {
                self.watch.spent_lamp = true;
                self.anger(2, "灯火逼退")
            }
            Act::Power => self.raise("推翻实验台", 2),
            Act::Blackout => self.raise("拉下暗闸", 2),
            Act::Dive => {
                self.daze = 0;
                self.watch.wet = 2;
                self.raise("跳进水池", 2);
                self.stress(1, "湿衣拖累");
            }
            Act::Hook | Act::Retry if self.fx == Fx::Clang => self.raise("钓钩被没收", 1),
            Act::Hook | Act::Retry
                if self.fx == Fx::Rescue && !self.watch.hidden && self.daze == 0 =>
            {
                self.raise("池水翻涌", 1)
            }
            Act::Spare if self.rule == 1 => self.raise("催他核对水位", 1),
            Act::Submit | Act::Excuse | Act::Answer => self.anger(-1, "按规矩应答"),
            Act::Duck(_) if !self.watch.hidden => self.anger(1, "脱开抓捕"),
            Act::Guard | Act::Take if self.fx == Fx::Defend => self.anger(1, "抓捕落空"),
            _ => {}
        }
        if self.phase != Phase::Done {
            if a == Act::Light {
                self.watch.ash = true;
            }
            match a {
                Act::Hook | Act::Retry if self.fx == Fx::Clang => self.stress(1, "器具被收走"),
                Act::Drink => self.stress(-2, "喝下牛奶"),
                Act::Duck(_) | Act::Guard | Act::Take if self.fx == Fx::Hit => {
                    self.stress(2, "被抓伤")
                }
                Act::Take if !self.guard => self.stress(1, "硬扛"),
                Act::Endure => self.stress(2, "忍受喝止"),
                Act::Answer | Act::Excuse => self.stress(-1, "应答脱身"),
                Act::Light if self.fx == Fx::Flame => self.stress(-1, "驱离成功"),
                _ => {}
            }
        }
        if self.seen && self.daze == 0 && !self.watch.hidden && self.pos < 3 {
            self.last_seen = self.pos
        }
        self.check_panic();
    }
    pub fn carries_book(&self) -> bool {
        self.book && !self.watch.returned
    }
    pub fn borrowed_clip(&self) -> bool {
        !self.shelf && self.clip
    }
    pub fn first_fault(&self) -> u8 {
        if !self.watch.signed {
            1
        } else if self.carries_book() || self.borrowed_clip() {
            2
        } else if self.watch.ash {
            3
        } else if self.pos == 2 && self.pool != 1 {
            4
        } else {
            0
        }
    }
    pub(super) fn recur(&mut self, reason: u8) {
        let mut old = std::mem::take(&mut self.log);
        old.truncate(90);
        let mut next = Self::new(self.b.clone(), self.item, self.r);
        next.rule = self.rule;
        next.watch.loops = self.watch.loops.saturating_add(1);
        next.watch.echo = reason;
        next.watch.listened = self.watch.listened;
        next.watch.anger = next.watch.anger.max(self.watch.anger.min(3));
        if self.seen {
            next.spot();
        }
        next.log = old;
        next.fx = Fx::Glitch;
        let note = match reason {
            1 => "手心里多了一道没写完的签名。",
            2 => "有人在实验台上叩了两下。",
            3 => "有一股烧焦的火柴味。",
            _ => "后门的玻璃里只有我一个人的影子。",
        };
        next.say(format!("门外还是这间教室。{}钟又走回了第一格。", note));
        *self = next;
    }
    pub fn offer_json(&self) -> Vec<serde_json::Value> {
        self.offers()
            .into_iter()
            .map(|o| {
                let a = o.act;
                let mut obj = serde_json::json!(o);
                obj["test"] = serde_json::json!(self.check_plan(a, false));
                obj["sneak"] = serde_json::json!(self.check_plan(a, true));
                obj["covered"] = serde_json::json!(self.in_cover(a));
                obj["remembered"] = serde_json::json!(self.retry_clue(a));
                obj["eligible"] = serde_json::json!(stealthy(a));
                obj
            })
            .collect()
    }
}
