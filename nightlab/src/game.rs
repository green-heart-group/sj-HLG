use serde::{Deserialize, Serialize};
#[path = "pursuit.rs"]
mod pursuit;
pub use pursuit::*;
pub const SKILLS: [&str; 7] = ["力量", "洞察", "耐性", "交际", "才智", "敏捷", "运气"];
pub const NAMES: [&str; 7] = [
    "搬水队长",
    "窗边观察员",
    "长跑生",
    "化学课代表",
    "实验委员",
    "短跑队员",
    "幸运儿",
];
pub const BIOS: [&str; 7] = [
    "把实验台推过去。等他绕回来，人早就上岸了。",
    "第三排底下有根线。拉一下，主任就得去查电闸。",
    "他们说别碰池水。我想先把里面的人拉上来。",
    "主任最忙的时候，也得在作业收交表上签字。",
    "请他收走夹子，再下钩。他一次只能管一件事。",
    "去程两步就够。回来的时候，我还得替他留一步。",
    "他们没搜过这件校服。我自己也没搜过。",
];
pub const PERKS:[(&str,u8,&str);14]=[
("搬水队长",5,"推开同区或相邻的主任，让他本轮停手。没有攻击牌时改用操作。每场一次。"),
("硬架",3,"格挡后伤害再减 3 点。原地潜行 +7。"),
("看破线路",5,"在中排用调查拉闸，主任停手一轮并备好钓线。每场一次。受压查台、接钩 +20。"),
("最后一排",3,"看穿巡视路线。受压调查 +15，查中排时顺手取走笔记。"),
("闭气",5,"池边可用操作直接入水救人，损失 4 生命，免掷骰和没收。水花终止驱离，湿衣到下轮末都不能潜行和点灯。平时原地潜行 +10。"),
("耐受",3,"免疫第一次皂化。每场一次。"),
("课代表",5,"调查递交作业，主任本轮停手。每场一次。受压读须知、查名册 +15，能回应喝止。"),
("请假条",3,"被抓时用调查出示假条，免去攻击，每场一次。也能用调查回应喝止。"),
("实验委员",3,"每轮把攻击换成操作。可先递出诱饵，再救人。受压查台、接钩 +10。"),
("灯芯预留",2,"操作可点灯。被抓时留 1 点和一张操作可反应点灯。原地潜行 +10。"),
("折返跑",5,"每轮把攻击换成移动。与实验委员同装时改换防御。也能用移动主动点灯。潜行移动 +12。"),
("跟步",3,"留 1 点和一张移动，主任走远时可跟步。潜行移动 +10。"),
("阴差阳错",5,"第一次没收钓钩时，主任只拿到一截线头。下钩照常生效，首次救援失手可免费重掷。"),
("兜里还有",3,"入场自带一把废夹。救援失手后，下次额外加 1 点。受压调查 +8。")];
pub const BASES: [[u8; 7]; 7] = [
    [5, 2, 3, 1, 3, 4, 1],
    [1, 5, 2, 2, 3, 4, 2],
    [3, 2, 5, 1, 2, 4, 2],
    [2, 3, 2, 5, 2, 4, 1],
    [2, 4, 3, 1, 5, 3, 1],
    [2, 3, 3, 2, 2, 5, 2],
    [1, 3, 2, 2, 3, 3, 5],
];
pub const CARDS: [&str; 5] = ["移动", "操作", "调查", "攻击", "防御"];
pub const CARD_DESC: [&str; 5] = [
    "换位 · 退避",
    "器具 · 救人",
    "线索 · 查验",
    "灯火 · 牵制",
    "格挡 · 留用",
];
pub const TACT: [(&str, &str); 9] = [
    (
        "顺手牵羊",
        "本轮移动到中排时，自动拿到铁夹和笔记。可配合跟步。",
    ),
    (
        "声东击西",
        "主任没看见你时，远处的瓶声能耗掉他的巡视。他会远离你一步，已在尽头则原地查找。",
    ),
    (
        "屏息",
        "本轮潜行 +25。被追踪时，正常移动也会藏好直到轮末。主任仍会追查。",
    ),
    (
        "再试一次",
        "钓线滑脱时才打出，重新掷骰。本轮须保留技巧机会。",
    ),
    ("调包", "本轮首次没收引魂钓时，交出杂物，直接继续救援。"),
    ("课间冲刺", "本轮多一张移动。可以留到主任抓你时躲开。"),
    ("一心二用", "本轮多一张操作。"),
    ("有备无患", "立刻备好钓线，救援额外加 3。已经备好时不叠加。"),
    ("提前交卷", "本轮多一张调查，另补一张防御。"),
];
pub const SITES: [&str; 4] = ["前门讲台", "中排实验台", "后排皂化池", "楼外走廊"];
pub const PLACES: [&str; 5] = ["楼梯口", "器材柜", "医药箱", "门卫值班台", "化学实验室"];
pub const GOODS: [&str; 4] = ["空着口袋", "废试管夹", "牛奶", "后门钥匙"];
pub const PLACE_DESC: [&str; 5] = [
    "实验楼里还有一盏灯。沿走廊走到右侧的化学实验室。你可以顺路取一件物品。",
    "一把生锈的试管夹。先伸进池里，让主任把它没收，钓竿就安全了。",
    "一盒常温牛奶。被主任抓伤会逐轮损失体力。喝下牛奶能解除皂化并恢复生命。",
    "钥匙上的纸条写着「暂借，不要从前门归还」。在池边开锁，便能从后门离开。",
    "长槽里传出两声敲击。进去后要先救人，再决定要不要留下查明身份。",
];
pub const MOV: usize = 0;
pub const USE: usize = 1;
pub const SEE: usize = 2;
pub const HIT: usize = 3;
pub const DEF: usize = 4;
pub const EXTRA: usize = 5;
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct Build {
    pub a: [u8; 7],
    pub mask: u16,
    pub style: u8,
    pub avatar: u8,
    pub hard: bool,
    #[serde(default)]
    pub nightmare: bool,
}
impl Default for Build {
    fn default() -> Self {
        Self::new(4)
    }
}
impl Build {
    pub fn new(i: usize) -> Self {
        let mut b = Self {
            a: BASES[i],
            mask: 0,
            style: i as u8,
            avatar: (i % 2) as u8,
            hard: false,
            nightmare: false,
        };
        b.auto();
        b
    }
    pub fn auto(&mut self) {
        self.mask = 0;
        for i in 0..14 {
            if self.fit(i) {
                self.mask |= 1 << i
            }
        }
    }
    pub fn has(&self, i: usize) -> bool {
        self.mask & (1 << i) != 0
    }
    pub fn occupied(&self, i: usize) -> u8 {
        (i * 2..i * 2 + 2)
            .filter(|k| self.has(*k))
            .map(|k| PERKS[k].1)
            .sum()
    }
    pub fn fit(&self, k: usize) -> bool {
        self.occupied(k / 2) + PERKS[k].1 <= self.a[k / 2]
    }
    pub fn toggle(&mut self, k: usize) -> bool {
        if !self.has(k) && !self.fit(k) {
            return false;
        }
        self.mask ^= 1 << k;
        true
    }
    pub fn left(&self) -> i32 {
        19 - self.a.iter().map(|p| *p as i32).sum::<i32>()
    }
    pub fn valid(&self) -> bool {
        self.a.iter().all(|v| *v >= 1 && *v <= 5)
            && self.left() == 0
            && (0..7).all(|i| self.occupied(i) <= self.a[i])
            && self.style <= 7
            && self.avatar < 2
            && self.mask >> 14 == 0
    }
    pub fn edit(&mut self, i: usize, by: i8) {
        let n = self.a[i] as i8 + by;
        if n < 1 || n > 5 || (by > 0 && self.left() <= 0) {
            return;
        }
        self.a[i] = n as u8;
        self.style = 7;
        for k in [i * 2 + 1, i * 2] {
            if self.occupied(i) > self.a[i] {
                self.mask &= !(1 << k)
            }
        }
        if by > 0 {
            if n == 5 && PERKS[i * 2].1 == 5 {
                self.mask &= !(1 << (i * 2 + 1));
            }
            for k in [i * 2, i * 2 + 1] {
                if !self.has(k) && self.fit(k) {
                    self.mask |= 1 << k
                }
            }
        }
    }
    pub fn name(&self) -> &'static str {
        NAMES
            .get(self.style as usize)
            .copied()
            .unwrap_or("自选特长生")
    }
    pub fn actions(&self) -> [u8; 5] {
        let mut c = [1; 5];
        if self.has(8) {
            c[HIT] = 0;
            c[USE] += 1
        }
        if self.has(10) {
            c[MOV] += 1;
            if c[HIT] > 0 {
                c[HIT] -= 1
            } else {
                c[DEF] = 0
            }
        }
        c
    }
    pub fn maxhp(&self) -> i32 {
        11 + self.a[0] as i32 * 3
    }
    pub fn maxsp(&self) -> i32 {
        6 + self.a[2] as i32
    }
    pub fn maxmind(&self) -> i32 {
        5 + self.a[2] as i32 / 2 - (self.hard || self.nightmare) as i32
    }
    pub fn limit(&self) -> i32 {
        if self.hard || self.nightmare {
            2
        } else {
            3
        }
    }
    pub fn budget(&self) -> u8 {
        2
    }
    pub fn difficulty(&self) -> &'static str {
        if self.nightmare {
            "绝境"
        } else if self.hard {
            "紧迫"
        } else {
            "常规"
        }
    }
}
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum Phase {
    Play,
    Teacher,
    Follow,
    Catch,
    Retry,
    Shout,
    Done,
}
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum Act {
    Go(u8),
    Hide,
    Muffle,
    Answer,
    Endure,
    Bottle,
    Return,
    Ash,
    Push(u8),
    Notice,
    Identify,
    Study,
    GetBook,
    GetClip,
    Tie,
    Hook,
    Bait,
    Light,
    Provoke,
    Block,
    Drink,
    Open,
    Power,
    Blackout,
    Dive,
    Submit,
    Spare,
    Trade,
    Leave,
    End,
    Tick,
    Follow,
    Duck(u8),
    Guard,
    Excuse,
    Take,
    Pass,
    Retry,
    Trick(u8),
    Discard(u8),
    Swap(u8),
}
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum Fx {
    Tap,
    Page,
    Walk,
    Draw,
    Hit,
    Clang,
    Pour,
    Rescue,
    Die,
    Flame,
    Seal,
    Foot,
    Knock,
    Latch,
    Fail,
    Pass,
    Defend,
    Bell,
    Glitch,
    Whisper,
}
#[derive(Clone, Debug, Serialize)]
pub struct Offer {
    pub act: Act,
    pub desc: String,
    pub name: String,
    pub cost: usize,
    pub target: u8,
    pub warn: bool,
}
impl Offer {
    fn new(a: Act, c: usize, t: u8, n: &str, d: &str, w: bool) -> Self {
        Self {
            act: a,
            cost: c,
            target: t,
            name: n.to_owned(),
            desc: d.to_owned(),
            warn: w,
        }
    }
}
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Game {
    #[serde(default = "default_ap")]
    pub ap: u8,
    #[serde(default)]
    pub rescue_by: i32,
    #[serde(default)]
    pub watch: Watch,
    #[serde(default)]
    pub rule: u8,
    #[serde(default = "unknown_zone")]
    pub last_seen: u8,
    pub b: Build,
    pub item: usize,
    pub r: u64,
    pub turn: i32,
    pub pos: u8,
    pub wxh: u8,
    pub phase: Phase,
    pub foot: bool,
    pub hand: bool,
    pub seen: bool,
    pub daze: i32,
    pub hp: i32,
    pub sp: i32,
    pub mind: i32,
    pub soap: bool,
    pub pool: i8,
    pub cards: [u8; 5],
    pub t: Vec<u8>,
    pub deck: Vec<u8>,
    pub scrap: Vec<u8>,
    pub tech: bool,
    pub swap: i32,
    pub tries: i32,
    pub clip: bool,
    pub milk: bool,
    pub opened: bool,
    pub noted: bool,
    pub found: bool,
    pub book: bool,
    pub id: bool,
    pub tied: bool,
    pub rod_lost: bool,
    pub shelf: bool,
    pub power: bool,
    pub blackout: bool,
    pub sign: bool,
    pub resist: bool,
    pub lucky: bool,
    pub reroll: bool,
    pub letter: bool,
    pub spare: bool,
    pub quiet: bool,
    pub steal: bool,
    pub sub: bool,
    pub guard: bool,
    pub traded: bool,
    pub busy: bool,
    pub alerted: bool,
    pub reacted: bool,
    pub log: Vec<String>,
    pub last: String,
    pub die: i32,
    pub op_die: i32,
    pub fx: Fx,
    pub result: u8,
    pub score: i32,
}
fn unknown_zone() -> u8 {
    3
}
fn default_ap() -> u8 {
    2
}

// One line appears in the duty register each night. Reading it never changes the deck.
const DUTY: [(&str, &str); 3] = [
    ("封存试剂", "在中排交出防御，主任本轮留在原处查封条。"),
    ("复核水位", "在池边交出调查，让主任用处置去核对水位。"),
    (
        "提前签退",
        "救援有了结果后，回讲台用操作签退，立刻补一张移动。",
    ),
];
impl Game {
    pub fn new(b: Build, item: usize, seed: u64) -> Self {
        let mut s = Self {
            ap: b.budget(),
            rescue_by: b.limit(),
            watch: Watch {
                anger: if b.nightmare { 2 } else { 0 },
                stress: if b.nightmare { 2 } else { b.hard as u8 },
                ..Watch::default()
            },
            rule: (seed.count_ones() % 3) as u8,
            last_seen: unknown_zone(),
            swap: (b.a[6] / 2) as i32,
            hp: b.maxhp(),
            sp: b.maxsp(),
            mind: b.maxmind(),
            clip: item == 1 || b.has(13),
            milk: item == 2,
            b,
            item,
            r: seed.max(1),
            turn: 1,
            pos: 0,
            wxh: 1,
            phase: Phase::Play,
            foot: true,
            hand: true,
            seen: false,
            daze: 0,
            soap: false,
            pool: 0,
            cards: [0; 5],
            t: vec![],
            deck: vec![],
            scrap: vec![],
            tech: false,
            tries: 0,
            opened: false,
            noted: false,
            found: false,
            book: false,
            id: false,
            tied: false,
            rod_lost: false,
            shelf: true,
            power: false,
            blackout: false,
            sign: false,
            resist: false,
            lucky: false,
            reroll: false,
            letter: false,
            spare: false,
            quiet: false,
            steal: false,
            sub: false,
            guard: false,
            traded: false,
            busy: false,
            alerted: false,
            reacted: false,
            log: vec![],
            last: String::new(),
            die: 0,
            op_die: 0,
            fx: Fx::Latch,
            result: 0,
            score: 0,
        };
        s.cards = s.b.actions();
        s.deck = (0..18).map(|i| i % 9).collect();
        s.fill();
        if s.b.nightmare {
            s.spot();
            s.say("他叫出了我的名字。离救援截止只剩两轮。")
        } else {
            s.say("池沿响了两声。主任背对着我。我可以先查讲台，或者等他走远。")
        }
        s
    }
    pub fn valid(&self) -> bool {
        self.b.valid()
            && self.ap <= 4
            && self.rescue_by >= 0
            && self.rescue_by <= 4
            && self.watch.stress <= 5
            && self.watch.anger <= 6
            && self.watch.failures < 16
            && self.rule < 3
            && self.last_seen <= 3
            && self.pos < 4
            && (self.pos < 3 || self.phase == Phase::Done)
            && self.wxh < 3
            && self.item < 4
            && self.turn > 0
            && self.turn < 30
            && self.t.len() <= 3
            && self.t.len() + self.deck.len() + self.scrap.len() == 18
            && self
                .t
                .iter()
                .chain(&self.scrap)
                .chain(&self.deck)
                .all(|v| *v < 9)
            && self.cards.iter().all(|v| *v <= 6)
            && self.result <= 6
            && (self.result > 0) == (self.phase == Phase::Done)
    }
    fn rng(&mut self, n: usize) -> usize {
        self.r ^= self.r << 13;
        self.r ^= self.r >> 7;
        self.r ^= self.r << 17;
        (self.r as usize) % n
    }
    fn roll(&mut self, n: i32) -> i32 {
        self.rng(n as usize) as i32 + 1
    }
    fn fill(&mut self) {
        while self.t.len() < 3 {
            if self.deck.is_empty() {
                std::mem::swap(&mut self.deck, &mut self.scrap)
            }
            if self.deck.is_empty() {
                break;
            }
            let i = self.rng(self.deck.len());
            self.t.push(self.deck.swap_remove(i));
        }
    }
    fn say(&mut self, s: impl Into<String>) {
        let s = s.into();
        self.last = s.clone();
        self.log.push(format!("第 {} 轮   {}", self.turn, s));
        if self.log.len() > 90 {
            self.log.remove(0);
        }
    }
    pub fn limit(&self) -> i32 {
        if self.rescue_by == 0 {
            if self.b.hard {
                2
            } else {
                4
            }
        } else {
            self.rescue_by
        }
    }
    pub fn left(&self) -> i32 {
        (self.limit() + 1 - self.turn).max(0)
    }
    pub fn together(&self) -> bool {
        self.wxh == self.pos
    }
    fn spot(&mut self) {
        self.seen = true;
        self.last_seen = self.pos;
        self.watch.hidden = false;
    }
    fn trail(&self) -> u8 {
        if self.last_seen < 3 {
            self.last_seen
        } else {
            self.pos
        }
    }
    pub fn read_intent(&self) -> bool {
        self.b.has(3) || self.b.has(2) || self.noted || self.watch.listened
    }
    pub fn interrupt(&self) -> bool {
        self.hand && self.together() && self.daze == 0 && !self.watch.hidden
    }
    pub fn hook_bonus(&self) -> i32 {
        self.b.a[5] as i32
            + 2
            + if self.tied { 3 } else { 0 }
            + self.tries * if self.b.has(13) { 3 } else { 2 }
    }
    pub fn threshold(&self) -> i32 {
        if self.b.nightmare {
            11
        } else {
            10
        }
    }
    pub fn odds(&self) -> i32 {
        ((7 + self.hook_bonus() - self.threshold()) * 100 + 3).clamp(0, 600) / 6
    }
    pub fn room(&self) -> &'static str {
        SITES[self.pos as usize]
    }
    pub fn protected(&self) -> bool {
        self.sub || self.b.has(12) && !self.lucky
    }
    pub fn lamp(&self) -> Option<usize> {
        if self.watch.spent_lamp || self.watch.sealed || self.watch.wet > 0 {
            return None;
        }
        if self.b.has(9) && self.cards[USE] > 0 {
            Some(USE)
        } else if self.cards[HIT] > 0 {
            Some(HIT)
        } else if self.b.has(10) && self.cards[MOV] > 0 {
            Some(MOV)
        } else {
            None
        }
    }
    pub fn status(&self) -> String {
        if self.daze == 3 {
            return "本轮中断，另停两轮".into();
        }
        if self.daze > 0 {
            return format!("灯火驱离 · 停手还剩 {} 轮", self.daze);
        }
        if self.phase == Phase::Catch {
            return format!("他嘴里伸出一只手 · 攻击骰 D{}", self.attack_faces());
        }
        if self.phase == Phase::Shout {
            return "主任拍桌喝止。先选反应，他仍能移动".into();
        }
        if self.watch.hidden {
            return if self.seen {
                format!("你正藏着。他只会搜{}", SITES[self.trail() as usize])
            } else {
                "你正藏着，他仍按原路线巡视".into()
            };
        }
        if self.can_shout() {
            return "翻找声惹怒了他，他会先拍桌喝止".into();
        }
        if self.rush() && self.foot {
            return "主任能连续追过两区，留好反应牌".into();
        }
        if !self.hand && !self.foot {
            return "这轮他已经没有牌了".into();
        }
        if self.phase == Phase::Play {
            if let Some((cost, _)) = self.duty() {
                if self.cards[cost] > 0 {
                    if self.rule == 0 {
                        return if self.seen {
                            "他在追踪 · 可封存试剂"
                        } else {
                            "他将到中排 · 可封存试剂"
                        }
                        .into();
                    }
                    if self.rule == 1 {
                        return "他会没收器具 · 可请他复核水位".into();
                    }
                }
            }
        }
        if self.together() && self.hand {
            return if self.read_intent() {
                "会收器具，也会掐灭火柴"
            } else {
                "他的嘴唇动了动"
            }
            .into();
        }
        if !self.hand {
            return if self.together() && self.seen {
                "处置已耗 · 他仍会盯住你"
            } else {
                "处置已耗 · 不能抓人"
            }
            .into();
        }
        if !self.foot {
            return "巡视已耗 · 他留在原处".into();
        }
        if self.seen {
            if self.trail() != self.pos {
                return format!("他以为你在{}", SITES[self.trail() as usize]);
            }
            if self.wxh.abs_diff(self.pos) == 1 {
                return "他能走过来抓你".into();
            }
            return "隔着中排，他这轮够不到你".into();
        }
        if self.read_intent() {
            return if self.patrol() == self.pos {
                "将走到你身边，留牌应对".into()
            } else {
                format!("尚未发现你 · 将去{}", SITES[self.patrol() as usize])
            };
        }
        "正在巡视 · 未发现你".into()
    }
    fn patrol(&self) -> u8 {
        match self.wxh {
            0 | 2 => 1,
            _ => {
                if self.turn % 4 == 3 {
                    0
                } else {
                    2
                }
            }
        }
    }
    pub fn result_name(&self) -> &'static str {
        Self::ending_name(self.result)
    }
    pub fn ending_name(n: u8) -> &'static str {
        match n {
            1 => "全员到齐",
            2 => "引渡人",
            3 => "未签退",
            4 => "独自离开",
            5 => "皂化反应",
            6 => "迟到的人",
            _ => "夜间实验",
        }
    }
    pub fn ending(&self) -> &'static str {
        Self::ending_text(self.result)
    }
    pub fn ending_text(n: u8) -> &'static str {
        match n {
            1 => "我念出学长的名字，门外有人答了声「到」。\n我这才想起来，十七号是我的学号。",
            2 => "那滴生魂之泪在掌心里渐渐变暖。走出实验楼时，我身旁多了一串湿漉漉的脚印。",
            3 => "我把抄下的学号带了出去。纸条还在往下滴水。一个名字慢慢褪掉了。",
            4 => "我关好门，沿楼梯下楼。水池里又响了两下。我一直没有回头。",
            5 => "手指先是发白，随后浮起细密的泡沫。值日表上，我的名字被抄到了实验材料一栏。",
            6 => "铃响过了。窗外的校舍沉入墨色的水底。主任在黑板上写下了第二天的日期。",
            _ => "",
        }
    }
}
pub const DOOR: u8 = 0;
pub const DESK: u8 = 1;
pub const WATER: u8 = 2;
pub const TEACH: u8 = 3;
pub const SELF: u8 = 4;
impl Game {
    fn duty(&self) -> Option<(usize, u8)> {
        if !self.noted || self.spare {
            return None;
        }
        match self.rule {
            0 if self.pos == 1 && !self.together() && self.foot => Some((DEF, DESK)),
            1 if self.pos == 2 && self.interrupt() && self.pool == 0 => Some((SEE, WATER)),
            2 if self.pos == 0 && self.pool != 0 => Some((USE, DOOR)),
            _ => None,
        }
    }
    // Keep retreat and defense unless the player has actually run out of other options.
    fn trade_in(&self) -> Option<[usize; 2]> {
        if !self.can_pay() || self.traded || self.cards[USE] != 0 {
            return None;
        }
        let mut cards = [0; 2];
        let mut qty = 0;
        for k in [HIT, SEE, DEF, MOV] {
            for _ in 0..self.cards[k] {
                cards[qty] = k;
                qty += 1;
                if qty == 2 {
                    return Some(cards);
                }
            }
        }
        None
    }
    pub fn offers(&self) -> Vec<Offer> {
        use Act::*;
        let mut v = Vec::new();
        let mut add = |a, c: usize, t, n: &str, d: &str, w| {
            if c < 5 && (!self.can_pay() || self.cards[c] == 0) {
                return;
            }
            v.push(Offer::new(a, c, t, n, d, w));
        };
        match self.phase {
            Phase::Shout => {
                if self.guard {
                    add(
                        Muffle,
                        EXTRA,
                        SELF,
                        "躲在书包后",
                        "你已架防，挡住这声喝止，无需再交牌。",
                        false,
                    )
                } else if self.cards[DEF] > 0 {
                    add(
                        Muffle,
                        DEF,
                        SELF,
                        "捂住耳朵",
                        "用防御隔开声音，理智不受损。主任仍可追过来。",
                        false,
                    )
                }
                if (self.b.has(6) || self.b.has(7)) && self.cards[SEE] > 0 {
                    add(
                        Answer,
                        SEE,
                        TEACH,
                        "报出班级",
                        "交际特长。用调查回应点名，不损失理智，怒气降低 1。",
                        false,
                    )
                }
                add(
                    Endure,
                    EXTRA,
                    SELF,
                    "忍住不答",
                    &format!(
                        "理智 −{}。他已用掉处置，本轮不能再抓你。",
                        self.shout_loss()
                    ),
                    self.mind <= self.shout_loss(),
                );
            }
            Phase::Follow => {
                add(
                    Follow,
                    MOV,
                    DESK,
                    "跟进中排",
                    "消耗移动，跟进主任刚刚离开的位置。他看不见你。",
                    false,
                );
                add(Pass, EXTRA, SELF, "先不动", "留在原地，等待下一轮。", false);
            }
            Phase::Catch => {
                if let Some(c) = self.lamp() {
                    if self.b.has(9) && c == USE {
                        add(
                            Light,
                            c,
                            TEACH,
                            "反应点灯",
                            "他正抓向你，不能再掐火。灯油耗尽，立刻打断，之后停手一至两轮。",
                            false,
                        )
                    }
                }
                if self.cards[MOV] > 0 {
                    for d in 0..3 {
                        if self.pos.abs_diff(d) == 1 {
                            add(
                                Duck(d),
                                MOV,
                                d,
                                &format!("躲向{}", SITES[d as usize]),
                                if self.quiet {
                                    "消耗移动躲开抓捕，屏息能藏到轮末。"
                                } else {
                                    "消耗移动脱离抓捕，主任会记得你去了哪里。"
                                },
                                false,
                            )
                        }
                    }
                }
                if self.b.has(7) && !self.letter && self.cards[SEE] > 0 {
                    add(
                        Excuse,
                        SEE,
                        TEACH,
                        "亮出请假条",
                        "本场一次。主任松开手，去检查落款。",
                        false,
                    )
                }
                if self.cards[DEF] > 0 && !self.guard {
                    add(
                        Guard,
                        DEF,
                        SELF,
                        "抬臂格挡",
                        &format!(
                            "主任掷 D{}，你掷 D{}。只承受他高出的点数。",
                            self.attack_faces(),
                            6 + self.b.a[5]
                        ),
                        false,
                    )
                }
                if self.guard {
                    add(
                        Take,
                        EXTRA,
                        SELF,
                        "以书包格挡",
                        &format!(
                            "已经架防。主任掷 D{}，你掷 D{}。",
                            self.attack_faces(),
                            6 + self.b.a[5]
                        ),
                        false,
                    )
                } else {
                    add(
                        Take,
                        EXTRA,
                        SELF,
                        "硬扛一击",
                        &format!(
                            "主任掷 D{}，你掷 D{}。受伤可能引起皂化。",
                            self.attack_faces(),
                            2 + self.b.a[5]
                        ),
                        true,
                    );
                }
            }
            Phase::Retry => {
                add(
                    Retry,
                    EXTRA,
                    WATER,
                    "重新下钩",
                    if self.b.has(12) && !self.reroll {
                        "幸运儿可免费重掷一次，接受新点数。"
                    } else {
                        "使用「再试一次」，接受新点数。"
                    },
                    false,
                );
                add(
                    Pass,
                    EXTRA,
                    SELF,
                    "收线",
                    "保留重试的机会，下轮再拉。若已是最后一轮，请谨慎选择。",
                    true,
                );
            }
            Phase::Play => {
                let danger = self.interrupt();
                let here = self.pos;
                if self.b.has(0)
                    && !self.power
                    && self.pos.abs_diff(self.wxh) <= 1
                    && self.daze == 0
                    && (self.foot || self.hand)
                {
                    add(
                        Power,
                        if self.b.actions()[HIT] > 0 { HIT } else { USE },
                        TEACH,
                        "推倒实验台",
                        "力量特长。用实验台隔住主任，他本轮不能再出牌。",
                        false,
                    );
                }
                if self.b.has(2) && !self.blackout && here == 1 && self.daze == 0 {
                    add(
                        Blackout,
                        SEE,
                        DESK,
                        "拉下暗闸",
                        "洞察特长。切断本轮行动，备好钓线。主任会盯上你，怒气 +2。",
                        false,
                    );
                }
                if self.b.has(6) && !self.sign && self.daze == 0 && (self.foot || self.hand) {
                    add(
                        Submit,
                        SEE,
                        TEACH,
                        "请主任签收",
                        "交际特长。请他签收全班作业，立即消耗他本轮余牌。",
                        false,
                    );
                }
                if here == 0 {
                    if !self.noted {
                        add(
                            Notice,
                            SEE,
                            DOOR,
                            "翻值日簿 · 签名",
                            "签上名字，试着看清他的巡视路线和今夜的临时校规。",
                            false,
                        );
                    }
                    if self.watch.ash {
                        add(
                            Ash,
                            USE,
                            DOOR,
                            "收好火柴头",
                            "把燃尽的火柴放进讲台上的铁盒。",
                            false,
                        );
                    }
                    if self.book && !self.id {
                        add(
                            Identify,
                            SEE,
                            DOOR,
                            "核对点名册",
                            "用备课笔记里的学号查清学长的身份。",
                            false,
                        );
                    }
                }
                if here == 1 {
                    if self.carries_book() || self.borrowed_clip() {
                        add(
                            Return,
                            if self.cards[USE] > 0 { USE } else { SEE },
                            DESK,
                            if self.carries_book() {
                                "抄下学号并归还"
                            } else {
                                "放回试管夹"
                            },
                            "把借走的物件放回原位。抄下的学号可带回讲台核对。",
                            false,
                        )
                    }
                    if !self.found {
                        add(
                            Study,
                            SEE,
                            DESK,
                            "检查实验台",
                            if self.b.has(3) {
                                "发现笔记并取走。找到挂钩方法，救援加 3。"
                            } else {
                                "找到备课笔记和挂钩方法，救援加 3。"
                            },
                            false,
                        );
                    }
                    if self.found && !self.book {
                        add(
                            GetBook,
                            USE,
                            DESK,
                            "取走备课笔记",
                            "这是学长身份的线索。回前门与点名册对读。",
                            false,
                        );
                    }
                    if self.shelf && !self.clip {
                        add(
                            GetClip,
                            USE,
                            DESK,
                            "拿废试管夹",
                            "池边可以先牺牲这把夹子，骗掉主任的处置。",
                            false,
                        );
                    }
                }
                if self.rod_lost && self.pool == 0 {
                    add(
                        Tie,
                        SEE,
                        SELF,
                        "重接备用钩",
                        "把备用钩接回钓线，找回引魂钓。准备加 3，不叠加。",
                        false,
                    );
                }
                if here == 2 {
                    if self.pool == 0 {
                        if self.b.has(4) && self.hp > 4 {
                            add(Dive,USE,WATER,"闭气下水","必定救出。生命 −4，压力 +1，灯火熄灭。湿衣到下轮末，不能潜行撤退或点灯。",false);
                        }
                        if danger && self.clip {
                            add(
                                Bait,
                                USE,
                                WATER,
                                "先递废夹",
                                "诱使主任没收废夹，消耗他的处置。再下钩就安全了。",
                                false,
                            );
                        }
                        if !self.rod_lost && !self.busy {
                            let risk = danger && !self.protected();
                            let prep = if self.tied { 3 } else { 0 };
                            let tries = self.hook_bonus() - self.b.a[5] as i32 - 2 - prep;
                            let info = if risk {
                                "主任会没收钓钩！先骗他出手，或点火牵制。".to_owned()
                            } else {
                                format!(
                                    "{}救援 {}% · 敏捷 {} ＋ 钓竿 2{}{}，目标 {}。",
                                    if danger { "骗过没收。" } else { "" },
                                    self.odds(),
                                    self.b.a[5],
                                    if self.tied { " ＋ 准备 3" } else { "" },
                                    if tries > 0 {
                                        format!(" ＋ 重试 {}", tries)
                                    } else {
                                        "".to_owned()
                                    },
                                    self.threshold()
                                )
                            };
                            add(
                                Hook,
                                USE,
                                WATER,
                                if risk {
                                    "下钩 · 会被没收"
                                } else {
                                    "引魂钓救人"
                                },
                                &info,
                                risk,
                            );
                        }
                    }
                    if self.item == 3 && !self.opened {
                        add(
                            Open,
                            USE,
                            WATER,
                            "打开后门",
                            "用值班台的钥匙打开出口，再用移动离开。",
                            false,
                        );
                    }
                }
                if self.together() && self.daze == 0 && !self.watch.hidden {
                    if let Some(c) = self.lamp() {
                        add(
                            Light,
                            c,
                            TEACH,
                            if danger {
                                "划火柴 · 诱敌"
                            } else {
                                "用灯火驱离"
                            },
                            if danger {
                                "他会掐灭火柴，消耗处置。本轮不能再抓你。"
                            } else {
                                "耗尽灯油，驱离他一至两轮。有一半机会解除皂化。"
                            },
                            false,
                        );
                    }
                    if danger {
                        add(
                            Provoke,
                            HIT,
                            TEACH,
                            "敲响搪瓷盘",
                            "他会来制止你，消耗处置。主任无法用普通攻击击杀。",
                            false,
                        );
                    }
                }
                if self.pool == 1 && !self.watch.sealed && !self.watch.spent_lamp {
                    add(
                        Bottle,
                        USE,
                        SELF,
                        "封存生魂之泪",
                        "倒掉灯油，用灯瓶封住水滴。压力 −2，此后水滴不再施压，但这局不能再点灯。",
                        true,
                    )
                }
                if self.milk
                    && (self.soap
                        || self.hp < self.b.maxhp()
                        || self.watch.stress >= 2
                        || self.sp < self.b.maxsp())
                {
                    add(
                        Drink,
                        USE,
                        SELF,
                        "喝牛奶",
                        "解除皂化，恢复 8 生命和 2 体力。",
                        false,
                    );
                }
                for d in [2u8, 1, 0] {
                    if d.abs_diff(self.pos) == 1 {
                        let warn = d == self.wxh && self.hand && self.daze == 0;
                        add(
                            Go(d),
                            MOV,
                            d,
                            &format!("走到{}", SITES[d as usize]),
                            if warn {
                                "主任就在这里。进入后留意他的处置。"
                            } else if d == 2 {
                                "靠近池子。站在池边才能用引魂钓。"
                            } else if d == 1 {
                                "桌上有一只废夹和登记簿。"
                            } else {
                                "回到讲台，可以核对点名册或从前门离开。"
                            },
                            false,
                        );
                    }
                }
                if here == 0 || here == 2 && self.opened {
                    add(
                        Leave,
                        MOV,
                        here,
                        if here == 0 {
                            "从前门离开"
                        } else {
                            "从后门离开"
                        },
                        if self.pool == 0 {
                            "一旦离开，池子里的人就再也救不出来了。"
                        } else if self.pool == 1 && !self.id {
                            "带着生魂之泪离校。想查清身份，可以先回讲台核对点名册。"
                        } else {
                            "结束本局，查看结局和本局的行动记录。"
                        },
                        self.pool == 0,
                    );
                }
                if self.seen && !self.watch.hidden && self.can_sneak(Hide) {
                    add(
                        Hide,
                        if self.b.actions()[DEF] > 0 { DEF } else { SEE },
                        SELF,
                        "藏到桌下",
                        "花 1 体力在原地躲藏。成功后本轮避开抓捕，可安静调查或取物。",
                        false,
                    )
                }
                if !self.guard {
                    add(
                        Block,
                        DEF,
                        SELF,
                        "提前架防",
                        "本轮防御骰加 4 面。也可以把防御留到被抓时再用。",
                        false,
                    );
                }
                if let Some((cost, target)) = self.duty() {
                    let (n, d) = DUTY[self.rule as usize];
                    add(Spare, cost, target, n, d, false);
                }
                if let Some([a, b]) = self.trade_in() {
                    add(
                        Trade,
                        EXTRA,
                        SELF,
                        "临时腾手",
                        &format!("每轮一次，用{}、{}换一张操作。", CARDS[a], CARDS[b]),
                        a == MOV || b == MOV,
                    );
                }
            }
            _ => {}
        }
        v
    }
    pub fn tip(&self) -> String {
        if self.phase == Phase::Teacher {
            return "主任正在行动…".into();
        }
        if self.phase == Phase::Play && self.ap == 0 {
            return if self.can_push() {
                "已无行动点。可点一张技巧强撑，或结束本轮。"
            } else {
                "行动点用完。结束本轮，等行动牌刷新。"
            }
            .into();
        }
        if self.phase == Phase::Catch && self.ap == 0 && !self.guard {
            return "没留行动点。只能硬扛，留意可能的恐慌。".into();
        }
        if self.phase == Phase::Catch {
            return if self.guard {
                "已架防，可直接以书包格挡。"
            } else if self.lamp() == Some(USE) {
                "抓捕已耗掉处置。现在可以点灯。"
            } else {
                "他正抓你！用留在手里的牌反应。"
            }
            .into();
        }
        if self.phase == Phase::Shout {
            return format!("这声喝止会扣 {} 理智。捂耳或回应可免。", self.shout_loss());
        }
        if self.phase == Phase::Follow {
            return "他背过身了。现在能跟进一步。".into();
        }
        if self.phase == Phase::Retry {
            return "钩子滑了。要再试一次吗？".into();
        }
        if self.phase == Phase::Done {
            return "本局结束".into();
        }
        if self.watch.about_to_enter && self.watch.hidden {
            return "屏息进门成功。第一次普通移动仍然隐蔽，不必再花体力。".into();
        }
        if self.watch.hidden {
            return "藏身中。原地调查、取物、下钩不再判潜行。".into();
        }
        if self.phase == Phase::Play
            && self.pressured()
            && self.cards[SEE] > 0
            && self.watch.failures != 0
            && (self.pos == 0
                && ((!self.noted && self.retry_clue(Act::Notice))
                    || (self.book && !self.id && self.retry_clue(Act::Identify)))
                || self.pos == 1 && !self.found && self.retry_clue(Act::Study)
                || self.rod_lost && self.retry_clue(Act::Tie))
        {
            return "记住了上次找过的位置。再查同一处必成。".into();
        }
        if let Some((i, _)) = self.duty() {
            if self.cards[i] > 0 {
                return match self.rule {
                    0 => "可封存试剂，主任本轮留在原处。",
                    1 => "可请主任复核水位，骗掉处置再救人。",
                    _ => "回讲台签退，能立即多走一步。",
                }
                .into();
            }
        }
        if self.pool == 0 {
            if self.pos == 0 {
                if self.foot
                    && self.wxh == 1
                    && !self.seen
                    && self.turn % 4 != 3
                    && self.b.has(11)
                    && self.cards[MOV] > 0
                    && self.ap > 0
                {
                    if !self.noted && self.cards[SEE] > 0 {
                        return "先查值日须知，留移动牌等他转身。".into();
                    }
                    return "留一张移动，按空格结束，等他转身跟步。".into();
                }
                return if self.cards[MOV] > 0 {
                    "用移动到中排，再往池边走。"
                } else {
                    "没有移动了。可用课间冲刺或等下轮。"
                }
                .into();
            }
            if self.pos == 1 {
                if self.cards[SEE] > 0 && self.b.has(2) && !self.blackout && self.daze == 0 {
                    return "可拉下暗闸，备好钓线并牵制主任。".into();
                }
                if self.cards[SEE] > 0 && self.b.has(6) && !self.sign && self.hand {
                    return "可请他签收作业，再去池边。".into();
                }
                if self.cards[SEE] > 0 && !self.found {
                    return "先检查实验台，救援加 3。".into();
                }
                if self.cards[MOV] > 0 {
                    return "移到池边，留一张操作给引魂钓。".into();
                }
                return "需要换位时，试试课间冲刺或跟步。".into();
            }
            if self.b.has(4) && self.hp > 4 && self.cards[USE] > 0 {
                return if self.odds() == 100
                    && !self.busy
                    && !self.rod_lost
                    && (!self.interrupt() || self.protected())
                {
                    "此时下钩必成。下水会让你下一轮无法潜行撤退。"
                } else {
                    "下水必定救出，但湿衣让你下一轮无法潜行撤退。"
                }
                .into();
            }
            if self.busy {
                return "刚才失手了。下轮再救会有加成。".into();
            }
            if self.rod_lost {
                return if self.cards[SEE] > 0 {
                    "用调查接回备用钩。"
                } else {
                    "缺少调查牌，尝试提前交卷或等下轮。"
                }
                .into();
            }
            if self.cards[USE] == 0 {
                return if self.trade_in().is_some() {
                    "可临时腾手，用两张余牌换操作。"
                } else {
                    "操作已用完。可查技巧或等下一轮。"
                }
                .into();
            }
            if self.interrupt() && !self.protected() {
                if self.clip && self.cards[USE] > 1 {
                    return "先递废夹，再下钩。".into();
                }
                if self.b.has(6) && !self.sign && self.cards[SEE] > 0 {
                    return "请他签收作业，趁机救人。".into();
                }
                if self.b.has(0) && !self.power && self.cards[USE] > 1 {
                    return "用实验台挡住主任，再救人。".into();
                }
                return "先骗掉处置，再用引魂钓。".into();
            }
            return "现在可以下钩！".into();
        }
        if self.pool < 0 {
            return if self.id {
                "已查明身份。用移动离开实验室。"
            } else {
                "来迟了。收集证据或尽快离开。"
            }
            .into();
        }
        if self.pos == 2 && self.opened {
            return "可从后门离开，也能折返查清身份。".into();
        }
        if !self.book {
            return "去中排查笔记，或直接从前门离开。".into();
        }
        if !self.id {
            return "带笔记回前门，调查点名册。".into();
        }
        "身份已核实。用移动从出口离开。".into()
    }
    pub fn trick_valid(&self, idx: usize) -> bool {
        if self.tech || self.phase != Phase::Play || idx >= self.t.len() {
            return false;
        }
        match self.t[idx] {
            0 => self.pos != 1 && (!self.book || (!self.clip && self.shelf)),
            1 => !self.together() && !self.seen && self.foot && self.daze == 0,
            3 => false,
            4 => self.pool == 0 && !self.protected(),
            7 => self.pool == 0 && !self.tied,
            _ => true,
        }
    }
}

impl Game {
    fn outcome(&mut self, res: u8) {
        self.phase = Phase::Done;
        self.result = res;
        self.score = if self.pool == 1 { 500 } else { 0 }
            + if self.book { 120 } else { 0 }
            + if self.id { 280 } else { 0 }
            + if res <= 4 {
                100 + self.mind.max(0) * 5 + self.hp.max(0)
            } else {
                0
            };
        self.fx = if res <= 2 { Fx::Pass } else { Fx::Fail };
    }
    fn enter(&mut self, d: u8) {
        let previous = self.pos;
        let knew = self.seen;
        if self.pos == 0 && d != 0 {
            self.watch.departed = true;
        }
        self.pos = d;
        self.fx = Fx::Walk;
        if self.watch.hidden {
            if self.seen {
                self.last_seen = previous
            }
        } else if self.daze == 0 && (self.seen || self.together()) {
            self.spot();
            if !knew {
                self.anger(1, "撞见主任");
                self.stress(1, "撞见主任")
            }
        }
        let mut s = match d {
            0 => "我回到讲台。前门的把手上全是水。",
            1 => "我到了中排。登记表的封皮鼓了起来。",
            _ => "我站在皂化池边。泡沫里有一股很淡的槐花味。",
        }
        .to_owned();
        if d == 1 && self.steal {
            self.steal = false;
            let got = self.shelf && !self.clip;
            if got {
                self.clip = true;
                self.shelf = false;
            }
            self.found = true;
            self.tied = true;
            s = match (got, self.book) {
                (true, false) => "顺手牵羊  ·  收好试管夹和笔记，钓线已备妥。",
                (true, true) => "顺手牵羊  ·  收好试管夹，钓线已备妥。",
                _ => "顺手牵羊  ·  收好备课笔记，钓线已备妥。",
            }
            .into();
            self.book = true;
        }
        if self.watch.hidden {
            s.push_str("我藏进了阴影。")
        } else if self.together() && self.daze == 0 {
            s.push_str("主任看见我了。")
        }
        self.say(s);
    }
    fn trick(&mut self, i: usize, discard: bool) {
        let k = self.t.remove(i);
        self.scrap.push(k);
        self.tech = true;
        self.fx = Fx::Draw;
        if discard {
            self.say(format!("弃去「{}」，下轮补牌。", TACT[k as usize].0));
            return;
        }
        match k {
            0 => {
                self.steal = true;
                self.say("下一次进入中排时，顺手带走铁夹和笔记。")
            }
            1 => {
                let was = self.wxh;
                self.wxh = if self.pos < self.wxh {
                    (self.wxh + 1).min(2)
                } else {
                    self.wxh.saturating_sub(1)
                };
                self.foot = false;
                self.say(if was == self.wxh {
                    "玻璃瓶敲响墙角。主任在原处找声源，巡视已耗尽。"
                } else {
                    "玻璃瓶滚到了墙角。主任循声走远，巡视已耗尽。"
                });
            }
            2 => {
                self.quiet = true;
                self.say("我屏住呼吸，这轮移动能暂时藏好，潜行 +25。");
            }
            4 => {
                self.sub = true;
                self.say("杂物缠上了钓线。本轮没收时我仍能完成救援。");
            }
            5 => {
                self.cards[MOV] += 1;
                self.say("课间冲刺  ·  移动增加一张。");
            }
            6 => {
                self.cards[USE] += 1;
                self.say("一心二用  ·  操作增加一张。");
            }
            7 => {
                self.tied = true;
                self.say("有备无患  ·  救援检定加 3，持续到救出学长。");
            }
            8 => {
                self.cards[SEE] += 1;
                self.cards[DEF] += 1;
                self.say("提前交卷  ·  调查和防御各增加一张。");
            }
            _ => {}
        }
    }
    fn pull(&mut self, retry: bool) {
        let mut p = String::new();
        self.phase = Phase::Play;
        if self.interrupt() {
            self.hand = false;
            if self.protected() {
                if self.sub {
                    self.sub = false;
                } else {
                    self.lucky = true;
                }
                p = "主任没收了杂物。".into();
            } else {
                self.rod_lost = true;
                self.fx = Fx::Clang;
                self.say("钩子被没收！他这轮不能抓人了。用调查接上备用钩。");
                return;
            }
        }
        let b = self.hook_bonus();
        let d = if b + 1 >= self.threshold() {
            0
        } else {
            self.roll(6)
        };
        self.die = d;
        if d == 0 {
            p.push_str("钓线稳稳挂住了衣领。")
        } else {
            p += &format!(
                "掷出 {} ＋ {} ＝ {}，目标 {}。",
                d,
                b,
                d + b,
                self.threshold()
            );
        }
        if d == 0 || d + b >= self.threshold() {
            self.fx = Fx::Rescue;
            self.pool = 1;
            p.push_str("学长脱险，留下生魂之泪。");
        } else if !retry
            && ((self.b.has(12) && !self.reroll) || (!self.tech && self.t.contains(&3)))
        {
            self.fx = Fx::Die;
            self.phase = Phase::Retry;
            p.push_str("钩子滑了，还可以重掷。");
        } else {
            self.fx = Fx::Die;
            self.tries += 1;
            self.busy = true;
            p.push_str("钩子滑了。下轮重试有加成。");
        }
        self.say(p);
    }
    fn next(&mut self) {
        self.phase = Phase::Teacher;
        self.foot = false;
        self.hand = false;
        self.reacted = true;
    }
    fn damage(&mut self, guarded: bool) {
        let a = self.roll(self.attack_faces());
        let b = self.roll(2 + self.b.a[5] as i32 + if guarded { 4 } else { 0 });
        let reduced = if guarded && self.b.has(1) { 3 } else { 0 };
        let dmg = (a - b - reduced).max(0);
        self.op_die = a;
        self.die = b;
        self.hp = (self.hp - dmg).max(0);
        self.fx = if dmg > 0 { Fx::Hit } else { Fx::Defend };
        let mut msg = format!(
            "主任 {}  ·  防御 {}{}。",
            a,
            b,
            if reduced > 0 { "，硬架减 3" } else { "" }
        );
        if dmg > 0 {
            msg += &format!("生命 −{}。", dmg);
            if self.b.has(5) && !self.resist {
                self.resist = true;
                msg += "耐受抵消了皂化。"
            } else {
                self.soap = true;
                msg += "皂化，每轮体力 −1。"
            }
        } else {
            msg += "那只手擦过我的袖口。"
        }
        self.say(msg);
        self.next();
        if self.hp <= 0 {
            self.outcome(5)
        }
    }
    fn light(&mut self) {
        if self.interrupt() {
            self.hand = false;
            self.fx = Fx::Clang;
            self.say("那只手从嘴里探出来，掐灭了火柴。这轮他已不能抓人。");
            return;
        }
        let pinned = self.wxh == 2;
        self.wxh = (self.wxh + 1).min(2);
        self.hand = false;
        self.foot = false;
        self.watch.hidden = false;
        self.daze = if self.watch.anger >= 3 || self.b.nightmare {
            2
        } else {
            3
        };
        self.fx = Fx::Flame;
        let mut msg = format!(
            "{}灯油耗尽，之后停手 {} 轮。",
            if pinned {
                "主任僵在池边。"
            } else {
                "火光把他逼了回去。"
            },
            self.daze - 1
        );
        if self.soap {
            let d = self.roll(2);
            self.die = d;
            if d == 2 {
                self.soap = false;
                msg += "造化生效，皂化解除。"
            } else {
                msg += "皂化仍在。"
            }
        }
        self.say(msg);
        if self.phase == Phase::Catch {
            self.next()
        }
    }
    fn cleanup(&mut self) {
        let mut notes = String::new();
        if self.pool == 0 && self.left() <= 1 {
            self.pool = -1;
            notes += "水面静了。救援失败，仍可查明身份或逃出。";
            self.fx = Fx::Whisper;
        }
        let before = self.seen;
        let shocks = self.watch.shocks;
        self.end_pressure();
        if !before && self.seen {
            notes += "第二遍点名，他锁定了我。"
        }
        if shocks != self.watch.shocks {
            notes += "恐慌，额外损失 2 理智。"
        }
        if self.soap {
            self.sp = (self.sp - 1).max(0);
            notes += "皂化使体力 −1。"
        }
        self.mind = (self.mind - 1).max(0);
        if self.sp <= 0 {
            self.say("手臂上的泡沫漫过肩头。");
            self.outcome(5);
            return;
        }
        if self.mind <= 0 {
            self.say("铃声响起。");
            self.outcome(6);
            return;
        }
        self.daze = (self.daze - 1).max(0);
        self.foot = self.daze == 0;
        self.hand = self.daze == 0;
        self.turn += 1;
        self.phase = Phase::Play;
        self.ap = self.b.budget();
        self.cards = self.b.actions();
        self.tech = false;
        self.steal = false;
        self.sub = false;
        self.quiet = false;
        self.guard = false;
        self.busy = false;
        self.traded = false;
        self.reacted = false;
        self.alerted = false;
        let dealt = 3 - self.t.len();
        self.fill();
        if dealt > 0 {
            notes += &format!("补到「{}」。", TACT[*self.t.last().unwrap() as usize].0);
        }
        self.watch.hidden = false;
        self.watch.probed = false;
        self.watch.about_to_enter = false;
        if self.daze == 0 && (self.together() || self.seen) {
            self.spot();
        }
        if notes.is_empty() {
            notes = if self.daze > 0 {
                format!(
                    "主任退到了{}。还剩 {} 轮安全时间。",
                    SITES[self.wxh as usize], self.daze
                )
            } else if self.together() {
                "我一抬眼，发现他还在这里。留意他手里的处置。".into()
            } else {
                format!("主任在{}。{}", SITES[self.wxh as usize], self.tip())
            };
        }
        self.say(notes);
    }
    fn teacher(&mut self) {
        if self.daze > 0 || self.reacted || !self.hand && !self.foot {
            self.fx = Fx::Draw;
            self.cleanup();
            return;
        }
        if self.can_shout() {
            self.hand = false;
            self.phase = Phase::Shout;
            self.fx = Fx::Knock;
            self.say("「谁准你翻的？」他嘴里那只手重重拍在桌面上。声音从我耳朵里面响起。");
            return;
        }
        if self.together() && self.hand && !self.watch.hidden {
            self.spot();
            self.hand = false;
            self.phase = Phase::Catch;
            self.fx = Fx::Knock;
            self.say(if self.watch.anger >= 5 {
                "「留下！」嘴里的手越过桌面扣住我的肩。盛怒下攻击骰升到 D12。"
            } else {
                "「同学，你先把手拿开。」他的双手还背在身后，嘴里却伸出了一条胳膊。"
            });
            return;
        }
        if self.foot {
            let old = self.wxh;
            let rush = self.rush();
            self.foot = false;
            if self.seen {
                let target = if self.watch.hidden {
                    self.trail()
                } else {
                    self.pos
                };
                if rush {
                    self.wxh = target
                } else if self.wxh < target {
                    self.wxh += 1
                } else if self.wxh > target {
                    self.wxh -= 1
                }
            } else {
                self.wxh = self.patrol();
            }
            self.fx = Fx::Foot;
            if self.watch.hidden {
                if self.seen {
                    self.say(if self.wxh == self.trail() {
                        "他沿着脚印搜到原处，没找到我。他还没放弃。"
                    } else {
                        "他朝我最后露面的方向走去，没有回头。"
                    })
                } else {
                    self.say(format!(
                        "他从阴影旁经过，走向{}，并没有看见我。",
                        SITES[self.wxh as usize]
                    ))
                }
            } else if self.together() {
                self.spot();
                self.say(if old == self.wxh {
                    "他就在我身边，等着下一次出手。"
                } else if rush && self.hand {
                    "脚步声骤然加快。他一口气追过两区，伸手来抓我。"
                } else if rush {
                    "他快步追过两区，但这轮已经用掉了处置。"
                } else if self.hand {
                    "他绕过实验桌，停在我的面前。留意他嘴里的手。"
                } else {
                    "他追到了我面前，不过这轮已经不能再抓人了。"
                });
            } else if !self.seen
                && old.abs_diff(self.pos) == 1
                && self.wxh.abs_diff(self.pos) > 1
                && self.b.has(11)
                && self.cards[MOV] > 0
                && self.ap > 0
            {
                self.phase = Phase::Follow;
                self.say("主任转过身去，留出了一个空当。现在可用移动跟步。");
            } else {
                self.say(format!(
                    "{}  ·  主任移到{}。",
                    if self.seen { "追踪" } else { "巡视" },
                    SITES[self.wxh as usize]
                ));
            }
            return;
        }
        self.fx = Fx::Draw;
        self.cleanup();
    }
    pub fn act(&mut self, a: Act) -> bool {
        self.act_mode(a, false)
    }
    pub fn act_mode(&mut self, a: Act, silent: bool) -> bool {
        use Act::*;
        if silent && !self.can_sneak(a) {
            return false;
        }
        if self.phase == Phase::Done {
            return false;
        }
        match a {
            End if self.phase == Phase::Play => {}
            Tick if self.phase == Phase::Teacher => {}
            Trick(i) if self.trick_valid(i as usize) => {}
            Push(i) if self.can_push() && (i as usize) < self.t.len() => {}
            Discard(i)
                if self.phase == Phase::Play && !self.tech && (i as usize) < self.t.len() => {}
            Swap(i)
                if self.phase == Phase::Play
                    && self.turn == 1
                    && self.swap > 0
                    && (i as usize) < self.t.len() => {}
            _ => {
                let Some(choice) = self.offers().into_iter().find(|o| o.act == a) else {
                    return false;
                };
                if choice.cost < 5 {
                    if self.ap == 0 || self.cards[choice.cost] == 0 {
                        return false;
                    }
                    self.cards[choice.cost] -= 1;
                    self.ap -= 1;
                }
            }
        }
        if !matches!(a, Swap(_)) {
            self.swap = 0;
        }
        self.die = 0;
        self.op_die = 0;
        self.fx = Fx::Page;
        if !self.prepare(a, silent) {
            return true;
        }
        match a {
            Hide => {
                self.fx = Fx::Whisper;
            }
            Return => {
                let book = self.carries_book();
                if book {
                    self.watch.returned = true
                }
                if self.borrowed_clip() {
                    self.clip = false;
                    self.shelf = true
                }
                self.fx = Fx::Page;
                self.say(if book {
                    "我把学号抄在便签背面，合上笔记，把借的东西放回实验台。"
                } else {
                    "试管夹落回桌面，咔哒一声。"
                })
            }
            Ash => {
                self.watch.ash = false;
                self.fx = Fx::Latch;
                self.say("火柴头滑进铁盒，余烬灭了。")
            }
            Bottle => {
                self.watch.sealed = true;
                self.stress(-2, "封存水滴");
                self.fx = Fx::Pour;
                self.say("我倒掉灯油，旋紧瓶盖。水滴声停了，酒精灯也不能再点燃了。")
            }
            Push(k) => {
                let ti = self.t.remove(k as usize);
                self.scrap.push(ti);
                self.tech = true;
                self.watch.pushed = true;
                self.sp -= 2;
                self.ap += 1;
                self.raise("强撑一步", 1);
                self.stress(2, "强撑一步");
                self.fx = Fx::Glitch;
                self.say(format!(
                    "舍弃「{}」强撑一步。行动点 +1，体力 −2，压力 +2。主任听见了。",
                    TACT[ti as usize].0
                ));
            }
            Muffle => {
                self.fx = Fx::Defend;
                self.phase = Phase::Teacher;
                self.say("我捂住耳朵。桌面还在振，理智没有受损。")
            }
            Answer => {
                self.fx = Fx::Seal;
                self.phase = Phase::Teacher;
                self.say("「高三一班，值日。」他吞下了后半句喊声。")
            }
            Endure => {
                let loss = self.shout_loss();
                self.mind = (self.mind - loss).max(0);
                self.phase = Phase::Teacher;
                self.fx = Fx::Hit;
                self.say(format!("喊声在颅骨里回荡，理智 −{}。", loss));
                if self.mind == 0 {
                    self.outcome(6)
                }
            }
            Go(d) => self.enter(d),
            Notice => {
                self.noted = true;
                let (n, d) = DUTY[self.rule as usize];
                self.say(format!(
                    "{} 今夜可「{}」一次。{}",
                    if self.watch.signed {
                        "我签下名字。"
                    } else {
                        "补签的字在纸上消失了。"
                    },
                    n,
                    d
                ));
            }
            Study => {
                self.found = true;
                self.tied = true;
                if self.b.has(3) {
                    self.book = true;
                    self.say("发现挂钩法，救援 ＋3。顺着墨迹取下了备课笔记。")
                } else {
                    self.say("我学会了挂钩法，救援 ＋3。登记表下压着一本备课笔记。")
                }
            }
            Identify => {
                self.id = true;
                self.fx = Fx::Whisper;
                self.say(if self.pool < 0 {
                    "学号对上了。出勤栏里的名字刚刚晕成一团。"
                } else {
                    "学号对上了。今天的出勤栏里，早有人替他写下了「到」。"
                })
            }
            GetBook => {
                self.book = true;
                self.say("取得备课笔记。第十七号没有姓名，只有一圈未干的水渍。")
            }
            GetClip => {
                self.clip = true;
                self.shelf = false;
                self.fx = Fx::Clang;
                self.say("我把一把锈透的试管夹收进了袖口。")
            }
            Tie => {
                self.tied = true;
                self.rod_lost = false;
                self.say("备用钩已系牢。救援 ＋3。")
            }
            Hook => self.pull(false),
            Retry => {
                if self.b.has(12) && !self.reroll {
                    self.reroll = true
                } else if let Some(i) = self.t.iter().position(|k| *k == 3) {
                    self.trick(i, false);
                }
                self.pull(true)
            }
            Bait => {
                let borrowed = self.borrowed_clip();
                self.clip = false;
                self.hand = false;
                self.fx = Fx::Clang;
                if borrowed {
                    self.shelf = true;
                }
                self.say(if borrowed {
                    "嘴里的手夺过夹子，隔着两排桌子放回原位。处置已耗。"
                } else {
                    "他背着双手，从嘴里伸出另一只手收走了夹子。处置已耗。"
                })
            }
            Light => self.light(),
            Provoke => {
                self.hand = false;
                self.fx = Fx::Clang;
                self.say("「别敲了！」主任来收盘子，处置已经用完。")
            }
            Block => {
                self.guard = true;
                self.fx = Fx::Defend;
                self.say("我把书包护在胸前。本轮防御骰加四面。")
            }
            Drink => {
                self.milk = false;
                self.hp = (self.hp + 8).min(self.b.maxhp());
                self.sp = (self.sp + 2).min(self.b.maxsp());
                self.soap = false;
                self.fx = Fx::Pour;
                self.say("喝下牛奶，恢复生命和体力，皂化解除。")
            }
            Open => {
                self.opened = true;
                self.fx = Fx::Latch;
                self.say(if self.pool == 1 {
                    "钥匙转了半圈。我停下脚步，身后又响了两声，慢了半拍。"
                } else {
                    "钥匙转了半圈，后门的锁舌弹开了。过道里静得很。"
                })
            }
            Power => {
                self.power = true;
                self.foot = false;
                self.hand = false;
                if self.together() {
                    self.wxh = if self.wxh < 2 { self.wxh + 1 } else { 1 }
                }
                self.fx = Fx::Hit;
                self.say("我把实验台推过去，主任被隔在了另一边。这一轮安全。")
            }
            Blackout => {
                self.blackout = true;
                self.foot = false;
                self.hand = false;
                self.tied = true;
                self.fx = Fx::Glitch;
                self.say("总闸跳了。主任摸黑去复电，钓线已经准备好。")
            }
            Dive => {
                self.hp -= 4;
                self.pool = 1;
                self.fx = Fx::Rescue;
                self.say("学长脱险，生命 −4。水花扑灭了火光，湿衣到下轮末都无法潜行和点灯。")
            }
            Submit => {
                self.spot();
                self.sign = true;
                self.hand = false;
                self.foot = false;
                self.fx = Fx::Seal;
                self.say("「全班都交齐了？」嘴里的手签了字。他背后的点名册纹丝未动。")
            }
            Spare => {
                self.spare = true;
                self.fx = Fx::Seal;
                match self.rule {
                    0 => {
                        self.foot = false;
                        self.say("封存试剂  ·  主任停下来查封条，巡视已耗。这个办法只能用一次。")
                    }
                    1 => {
                        self.hand = false;
                        self.say("复核水位  ·  嘴里的手按住了量尺。处置已耗，现在下钩他管不了。")
                    }
                    _ => {
                        self.cards[MOV] += 1;
                        self.say("提前签退  ·  我在最后一栏签了名。补一张移动，可以马上离开。")
                    }
                }
            }
            Trade => {
                let [a, b] = self.trade_in().unwrap();
                self.cards[a] -= 1;
                self.cards[b] -= 1;
                self.cards[USE] += 1;
                self.traded = true;
                self.fx = Fx::Draw;
                self.say(format!(
                    "用{}和{}换了一张操作。本轮不能再换。",
                    CARDS[a], CARDS[b]
                ));
            }
            Leave => {
                let fault = self.first_fault();
                if fault > 0 {
                    self.recur(fault);
                    return true;
                }
                self.pos = 3;
                self.say("我穿过门口。门在背后悄悄关上了。");
                self.outcome(if self.pool == 1 {
                    if self.id {
                        1
                    } else {
                        2
                    }
                } else if self.book {
                    3
                } else {
                    4
                });
            }
            End => {
                self.phase = Phase::Teacher;
                self.fx = Fx::Tap;
                self.say("我停下动作，留意他的脚步。");
            }
            Tick => self.teacher(),
            Follow => {
                self.enter(1);
                self.phase = Phase::Teacher;
            }
            Duck(d) => {
                self.watch.hidden = self.quiet;
                self.enter(d);
                self.say(format!("我闪到{}，他扑了个空。", self.room()));
                self.next()
            }
            Guard => self.damage(true),
            Take => self.damage(self.guard),
            Excuse => {
                self.letter = true;
                self.fx = Fx::Seal;
                self.say("假条上有班主任的签字。他只好放开我。");
                self.next()
            }
            Pass => {
                self.fx = Fx::Tap;
                if self.phase == Phase::Follow {
                    self.phase = Phase::Teacher;
                    self.say("我没有跟过去。")
                } else {
                    self.tries += 1;
                    self.busy = true;
                    self.phase = Phase::Play;
                    self.say("我重新收好钓线，下一轮再试。")
                }
            }
            Trick(k) => self.trick(k as usize, false),
            Discard(k) => self.trick(k as usize, true),
            Swap(k) => {
                let lost = self.t.remove(k as usize);
                self.scrap.push(lost);
                self.swap -= 1;
                self.fill();
                self.fx = Fx::Draw;
                self.say(format!(
                    "运气  ·  换得「{}」。",
                    TACT[*self.t.last().unwrap() as usize].0
                ));
            }
        }
        self.agitate(a);
        debug_assert!(self.valid());
        true
    }
}

impl Game {
    /// Current round first. Wait in place, decline follow-ups, and stop at the
    /// first unknown patrol or decision that requires the player's response.
    pub fn outlook(&self) -> Vec<String> {
        const ZONES: [&str; 3] = ["前门", "中排", "池边"];
        let mut slots = vec![String::new(); 4];
        let mut sim = self.clone();
        let can_read = self.read_intent();
        'horizon: for slot in &mut slots {
            let round = sim.turn;
            // End, patrol, optional follow, then cleanup or a pending catch.
            for _ in 0..6 {
                match sim.phase {
                    Phase::Done => break 'horizon,
                    Phase::Shout => {
                        *slot = format!("喝止 · 理智−{}", sim.shout_loss());
                        break 'horizon;
                    }
                    Phase::Catch => {
                        *slot = if slot.contains("疾追") {
                            "疾追 · 将抓捕"
                        } else if self.phase == Phase::Catch {
                            "抓捕中 · 需反应"
                        } else {
                            "将抓捕 · 需反应"
                        }
                        .into();
                        break 'horizon;
                    }
                    Phase::Retry => {
                        *slot = if sim.daze > 0 {
                            "停手 · 待重试"
                        } else {
                            "待决定 · 可重试"
                        }
                        .into();
                        break 'horizon;
                    }
                    Phase::Follow => {
                        if slot.is_empty() {
                            *slot = "可跟步 · 到中排".into();
                        }
                        if !sim.act(Act::Pass) {
                            break 'horizon;
                        }
                    }
                    Phase::Play => {
                        if !sim.act(Act::End) {
                            break 'horizon;
                        }
                    }
                    Phase::Teacher => {
                        if sim.daze > 0 {
                            *slot = "停手".into();
                        } else if sim.watch.hidden && sim.seen {
                            *slot = format!("搜{} · 落空", ZONES[sim.trail() as usize]);
                        } else if sim.can_shout() {
                            *slot = format!("将喝止 · −{}", sim.shout_loss());
                            break 'horizon;
                        } else if sim.reacted || (!sim.foot && !sim.hand) {
                            if slot.is_empty() {
                                *slot = "本轮牌已耗尽".into();
                            }
                        } else if !sim.foot {
                            if slot.is_empty() {
                                *slot = "巡视已耗".into();
                            }
                        } else if !can_read && !sim.together() && !sim.seen {
                            // Even a later capture time could reveal the hidden patrol.
                            if !sim.hand {
                                *slot = "处置已耗".into();
                            }
                            break 'horizon;
                        }
                        let (from, tracking, sprint, masked) =
                            (sim.wxh, sim.seen, sim.rush(), sim.watch.hidden);
                        sim.teacher();
                        if sim.turn == round && sim.phase != Phase::Done && from != sim.wxh {
                            let to = ZONES[sim.wxh as usize];
                            *slot = if masked && tracking {
                                format!("搜{} · 落空", to)
                            } else if sprint {
                                format!("疾追到{}", to)
                            } else if sim.phase == Phase::Follow {
                                format!("去{} · 可跟步", to)
                            } else if tracking && sim.watch.hidden {
                                "搜寻落空".into()
                            } else if !sim.hand {
                                if can_read {
                                    format!("去{} · 无处置", to)
                                } else {
                                    "处置已耗".into()
                                }
                            } else if tracking {
                                "正在追踪".into()
                            } else {
                                format!("去{}", to)
                            };
                        }
                    }
                }
                if sim.phase == Phase::Done {
                    break 'horizon;
                }
                if sim.turn != round {
                    break;
                }
            }
            if sim.turn == round {
                break;
            }
        }
        slots
    }
}

#[cfg(test)]
#[path = "game_checks.rs"]
mod game_checks;
