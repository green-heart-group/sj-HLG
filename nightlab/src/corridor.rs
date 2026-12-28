//! Actions before crossing the threshold. Navigation itself is free.
use crate::game::*;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};

#[derive(Clone, Serialize, Deserialize, Default)]
#[serde(default)]
pub struct Corridor {
    rng: u64,
    pub gear_roll: [u8; 4],
    pub listen: u8,
    pub noise: u8,
    pub checks: Vec<CheckResult>,
}
impl Corridor {
    pub fn new(seed: u64) -> Self {
        Self {
            rng: seed.max(1),
            ..Default::default()
        }
    }
    fn die(&mut self) -> u8 {
        self.rng = self
            .rng
            .wrapping_mul(6364136223846793005)
            .wrapping_add(1442695040888963407);
        1 + ((self.rng >> 32) % 100) as u8
    }
    pub fn valid(&self) -> bool {
        self.listen <= 2
            && self.noise <= 4
            && self.gear_roll.iter().all(|v| *v <= 2)
            && self.checks.len() <= 4
    }
    fn plan(&self, b: &Build, site: usize, careful: bool) -> Plan {
        let [s, p, e, c, i, a, l] = b.a.map(i32::from);
        let (label, pct, why) = match site {
            1 => (
                "静取废夹",
                39 + 4 * s + 5 * i + 2 * l,
                format!("39＋力量{}＋才智{}＋运气{}", s * 4, i * 5, l * 2),
            ),
            2 => (
                "取出牛奶",
                43 + 4 * p + 4 * e + 3 * l,
                format!("43＋洞察{}＋耐性{}＋运气{}", p * 4, e * 4, l * 3),
            ),
            3 => (
                "摘下钥匙",
                35 + 6 * c + 4 * a + 3 * l,
                format!("35＋交际{}＋敏捷{}＋运气{}", c * 6, a * 4, l * 3),
            ),
            4 => (
                "隔门听声",
                30 + 7 * p + 3 * i + 2 * l,
                format!("30＋洞察{}＋才智{}＋运气{}", p * 7, i * 3, l * 2),
            ),
            _ => {
                let bonus = if self.listen == 1 { 16 } else { 0 };
                let quiet = if careful { 20 } else { 0 };
                let penalty = self.noise as i32 * 7;
                (
                    "无声进门",
                    36 + 6 * a + 3 * p + 2 * l + bonus + quiet - penalty,
                    format!(
                        "36＋敏捷{}＋洞察{}＋运气{}＋听门{}＋屏息{}－响动{}",
                        6 * a,
                        3 * p,
                        2 * l,
                        bonus,
                        quiet,
                        penalty
                    ),
                )
            }
        };
        Plan {
            label,
            pct: pct.clamp(15, 97) as u8,
            search: None,
            why,
            perk: String::new(),
            cost: if careful { 2 } else { 0 },
        }
    }
    pub fn attempt(&mut self, b: &Build, site: usize) -> bool {
        if !(1..=4).contains(&site)
            || if site == 4 {
                self.listen != 0
            } else {
                self.gear_roll[site] != 0
            }
        {
            return false;
        }
        let t = self.plan(b, site, false);
        let d = self.die();
        let ok = d <= t.pct;
        let status = if ok {
            1
        } else {
            self.noise += 1;
            2
        };
        let note = if site == 4 {
            self.listen = status;
            if ok {
                "听清了巡向，进门 +16"
            } else {
                "门框轻响，响动 +1"
            }
        } else {
            self.gear_roll[site] = status;
            if ok {
                "安静取得物资"
            } else {
                "仍取到物资，响动 +1"
            }
        };
        self.checks.push(t.roll(d, note));
        true
    }
    pub fn cross(&mut self, g: &mut Game, careful: bool) -> bool {
        let t = self.plan(&g.b, 5, careful);
        let d = self.die();
        let ok = d <= t.pct;
        let alert = g.b.nightmare || self.noise >= 2 || !ok;
        let c = t.roll(
            d,
            if !ok {
                "门轴尖响，他锁定了我"
            } else if alert {
                "门没响，他已在追踪"
            } else {
                "主任还没发现我"
            },
        );
        g.sp -= i32::from(t.cost);
        g.watch.listened = self.listen == 1;
        g.log.clear();
        for check in &self.checks {
            g.log.push(format!("走廊   {}", check.line()))
        }
        if self.noise > 0 {
            g.anger(self.noise as i8, "走廊响动");
            g.stress(self.noise.min(2) as i8, "走廊响动")
        }
        if alert {
            g.raise("门轴尖响", if ok { 0 } else { 2 })
        }
        if !ok {
            g.stress(1, "推门失手")
        }
        if careful && ok {
            g.watch.hidden = true;
            g.watch.about_to_enter = true;
        }
        let line = format!(
            "{}。{}",
            c.line(),
            if careful && ok {
                "屏息成功，已藏好。"
            } else if alert {
                "他会一直追。"
            } else {
                "池沿响了两声。"
            }
        );
        g.log.push(format!("门口   {}", line));
        g.last = line;
        g.watch.test = Some(c);
        !ok || self.noise >= 2
    }
    pub fn view(&self, b: &Build, site: usize) -> Value {
        json!({"at":self.plan(b,site,false),"door":self.plan(b,5,false),"quietDoor":self.plan(b,5,true),
               "listen":self.listen,"noise":self.noise,"visited":self.gear_roll,"last":self.checks.last(),
               "alarm":b.nightmare||self.noise>=2})
    }
}
