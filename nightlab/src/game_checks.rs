use super::{Act::*, *};
use crate::{
    corridor::Corridor,
    engine::{Cues, Engine},
};
use serde_json::{json, Value};

fn lab(style: usize) -> Game {
    Game::new(Build::new(style), 0, 81)
}
fn take(g: &mut Game, a: Act) {
    assert!(
        g.act(a),
        "rejected {a:?}, phase {:?}, turn {}, offers {:?}",
        g.phase,
        g.turn,
        g.offers()
    );
    assert!(g.valid());
}
fn has(g: &Game, a: Act) -> bool {
    g.offers().iter().any(|o| o.act == a)
}
fn frozen(g: &Game) -> String {
    serde_json::to_string(g).unwrap()
}
fn advance(g: &mut Game) {
    for _ in 0..9 {
        match g.phase {
            Phase::Play | Phase::Done => return,
            Phase::Teacher => take(g, Tick),
            Phase::Shout => take(g, Endure),
            Phase::Catch => take(g, Take),
            Phase::Follow => take(g, Pass),
            Phase::Retry => take(g, Retry),
        }
    }
    panic!("stuck in {:?}", g.phase)
}

#[test]
fn every_stat_allocation_and_auto_perk_budget() {
    let mut count = 0;
    for mut code in 0..5usize.pow(7) {
        let a = std::array::from_fn(|_| {
            let v = (code % 5 + 1) as u8;
            code /= 5;
            v
        });
        if a.iter().sum::<u8>() != 19 {
            continue;
        }
        count += 1;
        let mut b = Build {
            a,
            mask: 0,
            style: 7,
            avatar: 0,
            hard: false,
            nightmare: false,
        };
        assert!(b.valid());
        b.auto();
        assert!(b.valid());
        assert_eq!(b.actions().iter().sum::<u8>(), 5);
        let g = Game::new(b, count % 4, count as u64);
        assert_eq!((g.ap, g.left(), g.t.len(), g.deck.len()), (2, 3, 3, 15));
        assert!(g.valid() && has(&g, Go(1)) && has(&g, Notice));
    }
    assert_eq!(count, 7140);
    for i in 0..7 {
        let b = Build::new(i);
        assert!(b.valid() && b.has(2 * i));
    }
}

#[test]
fn all_seven_presets_can_finish_all_three_modes_without_a_reset() {
    let routes: Vec<Value> = serde_json::from_str(include_str!("../tools/routes06.json")).unwrap();
    let mut done = [[false; 7]; 3];
    let mut events = [0usize; 3];
    let mut companions = 0;
    for r in routes {
        let mut e = Engine::new(None);
        let (d, i) = (
            r["difficulty"].as_u64().unwrap() as usize,
            r["style"].as_u64().unwrap() as usize,
        );
        e.seed = r["engineSeed"].as_str().unwrap().parse().unwrap();
        for (cmd, p) in [("start", 0), ("style", i), ("difficulty", d), ("go", 0)] {
            let s = e.handle(&json!({"cmd":cmd,"p":p}));
            assert_eq!(s["msg"], "");
        }
        if r["gear"] != 0 {
            e.handle(&json!({"cmd":"node","p":r["gear"]}));
            e.handle(&json!({"cmd":"pick"}));
        }
        e.handle(&json!({"cmd":"node","p":4}));
        if r["listen"] == true {
            e.handle(&json!({"cmd":"listen"}));
        }
        let mut s = e.handle(&json!({"cmd":"enter","p":(r["careful"]==true)as u8}));
        assert_eq!(s["g"]["ap"], 2);
        assert_eq!(s["g"]["rescue_by"], if d == 0 { 3 } else { 2 });
        if d == 2 {
            assert_eq!(s["g"]["seen"], true)
        }
        let mut footsteps = 0;
        for a in r["actions"].as_array().unwrap() {
            let mut q = a.clone();
            q["cmd"] = json!("act");
            q["seq"] = s["seq"].clone();
            s = e.handle(&q);
            assert_eq!(s["msg"], "", "diff {d} style {i} {q}");
            assert_eq!(s["act"], q["act"]);
            assert_eq!(s["g"]["watch"]["loops"], 0);
            assert!(s["g"]["ap"].as_u64().unwrap() <= 2);
            if let Some(k) = s["cry"].as_u64() {
                events[k as usize] += 1;
            }
            let move_or_rescue = s["fx"] == "Rescue"
                || s["act"].get("Go").is_some()
                || s["act"].get("Duck").is_some()
                || ["Open", "Follow", "Leave"].iter().any(|k| s["act"] == *k);
            assert_eq!(s["escort"], s["g"]["pool"] == 1 && move_or_rescue, "{q}");
            if s["escort"] == true {
                footsteps += 1
            }
        }
        assert_eq!(s["screen"], "result");
        assert_eq!(s["g"]["result"], 1);
        assert_eq!(s["g"]["pool"], 1);
        assert_eq!(s["g"]["id"], true);
        assert_eq!(s["g"]["turn"], r["turn"]);
        assert!(footsteps >= 2);
        companions += footsteps;
        done[d][i] = true;
        assert_eq!(e.data.ends, [1, 0, 0, 0, 0, 0]);
        assert!(!e.resume());
    }
    assert!(events[0] > 0 && events[1] > 0 && companions >= 42);
    assert_eq!(done, [[true; 7]; 3]);
}

#[test]
fn hallway_does_not_allow_repeated_rolls_and_failed_loot_stays_available() {
    let mut failures = 0;
    for seed in 1..400 {
        let mut e = Engine::new(None);
        e.seed = seed;
        e.handle(&json!({"cmd":"start"}));
        e.handle(&json!({"cmd":"go"}));
        for k in 1..=4 {
            let prior = e.handle(&json!({"cmd":"node","p":k}));
            let cmd = if k == 4 { "listen" } else { "pick" };
            let s = e.handle(&json!({"cmd":cmd}));
            assert_eq!(s["road"]["last"]["pct"], prior["road"]["at"]["pct"]);
            if k != 4 {
                assert_eq!(s["gear"], k);
            }
            if s["road"]["last"]["ok"] == false {
                failures += 1
            }
            let dup = e.handle(&json!({"cmd":cmd}));
            assert_eq!(s["road"], dup["road"]);
            let stale = e.handle(&json!({"cmd":cmd,"seq":s["seq"]}));
            assert_eq!(stale["cmd"], "slow");
        }
        let s = e.handle(&json!({"cmd":"node","p":4}));
        let lab = e.handle(&json!({"cmd":"enter","p":1}));
        assert_eq!(
            s["road"]["quietDoor"]["pct"],
            lab["g"]["watch"]["test"]["pct"]
        );
        assert_eq!(
            lab["g"]["sp"].as_i64().unwrap(),
            lab["max"][1].as_i64().unwrap() - 2
        );
        if s["road"]["noise"].as_u64().unwrap() >= 2 {
            assert_eq!(lab["g"]["seen"], true)
        }
    }
    assert!(failures > 0)
}

#[test]
fn silent_door_permits_one_ordinary_step_without_paying_twice() {
    let mut g = lab(0);
    let mut road = Corridor::new(1);
    road.cross(&mut g, true);
    assert!(g.watch.hidden && g.watch.about_to_enter);
    let sp = g.sp;
    take(&mut g, Notice);
    take(&mut g, Go(1));
    assert!(g.watch.hidden && !g.watch.about_to_enter);
    assert!(g.watch.test.is_none());
    assert_eq!(g.sp, sp);
    take(&mut g, End);
    advance(&mut g);
    assert_eq!(g.turn, 2);
    assert!(!g.watch.hidden);
}

#[test]
fn hold_cards_pay_reactions_and_renew_at_bell() {
    let mut g = lab(4);
    take(&mut g, Notice);
    let kept = g.t.clone();
    take(&mut g, End);
    take(&mut g, Tick);
    assert_eq!(g.phase, Phase::Follow);
    take(&mut g, Follow);
    assert_eq!(g.ap, 0);
    assert_eq!(g.pos, 1);
    take(&mut g, Tick);
    assert_eq!(g.ap, 2);
    assert_eq!(g.cards, g.b.actions());
    assert_eq!(g.t, kept);
    take(&mut g, Discard(0));
    assert!(!g.act(Discard(0)));
    assert_eq!(g.t, kept[1..]);
    take(&mut g, End);
    advance(&mut g);
    assert_eq!(&g.t[..2], &kept[1..]);
    assert_eq!(g.t.len(), 3);
    let mut h = lab(2);
    take(&mut h, Notice);
    take(&mut h, Go(1));
    take(&mut h, End);
    take(&mut h, Tick);
    assert_eq!(h.phase, Phase::Catch);
    assert_eq!(h.ap, 0);
    assert_eq!(h.offers().len(), 1);
    assert!(has(&h, Take));
    assert!(!h.act(Guard));
}

#[test]
fn push_and_trade_are_optional_and_not_infinite() {
    let mut g = lab(0);
    let sp = g.sp;
    assert!(!g.act(Push(1)));
    take(&mut g, Notice);
    take(&mut g, Push(1));
    assert_eq!((g.ap, g.sp, g.watch.stress, g.t.len()), (2, sp - 2, 2, 2));
    assert!(g.seen && g.watch.pushed && g.tech);
    take(&mut g, End);
    advance(&mut g);
    assert!(!g.can_push() && !g.act(Push(0)));
    let mut h = lab(1);
    h.cards[USE] = 0;
    let prev = h.cards;
    take(&mut h, Trade);
    assert_eq!(h.ap, 2);
    assert!(h.traded);
    assert_eq!(h.cards.iter().sum::<u8>(), prev.iter().sum::<u8>() - 1);
    assert!(!h.act(Trade));
}

#[test]
fn one_die_for_two_lines_and_perks_matter() {
    let mut outcomes = [false; 3];
    for seed in 1..400 {
        let mut g = Game::new(Build::new(1), 0, seed);
        g.pos = 1;
        g.spot();
        g.watch.anger = 3;
        let mut without = g.clone();
        without.b.mask = 0;
        let test = g.check_plan(Study, false).unwrap();
        assert!(test.pct > without.check_plan(Study, false).unwrap().pct);
        let plan = g.check_plan(Study, true).unwrap();
        let roll = g.clone().roll(100) as u8;
        let sp = g.sp;
        assert!(g.act_mode(Study, true));
        let c = g.watch.test.as_ref().unwrap();
        assert_eq!(c.roll, roll);
        assert_eq!(c.pct, plan.pct);
        assert_eq!(c.ok, roll <= plan.pct);
        assert_eq!(g.found, roll <= plan.search.unwrap());
        assert_eq!(g.watch.hidden, c.ok);
        assert_eq!((g.ap, g.sp), (1, sp - 1));
        if !g.found {
            outcomes[0] = true;
            assert!(g.retry_clue(Study));
            g.cards[SEE] = 1;
            assert!(g.check_plan(Study, false).is_none());
            take(&mut g, Study);
            assert!(g.found && !g.retry_clue(Study));
        } else {
            outcomes[if c.ok { 2 } else { 1 }] = true;
        }
    }
    assert!(outcomes.into_iter().all(|x| x));
}

#[test]
fn escalation_and_panic_follow_player_actions() {
    let mut g = lab(3);
    g.spot();
    g.wxh = 2;
    g.watch.anger = 2;
    g.watch.probed = true;
    let mind = g.mind;
    let snapshot = frozen(&g);
    assert!(g.outlook()[0].contains("喝止"));
    assert_eq!(frozen(&g), snapshot);
    take(&mut g, End);
    take(&mut g, Tick);
    assert_eq!(g.phase, Phase::Shout);
    assert!(!g.hand);
    take(&mut g, Answer);
    assert_eq!(g.ap, 1);
    assert_eq!(g.mind, mind);
    assert_eq!(g.watch.anger, 1);
    advance(&mut g);
    assert!(g.seen);
    g.watch.anger = 5;
    g.wxh = 2;
    assert!(g.rush());
    assert_eq!(g.attack_faces(), 12);
    assert!(g.outlook()[0].contains("疾追"));
    take(&mut g, End);
    take(&mut g, Tick);
    assert_eq!(g.wxh, 0);
    take(&mut g, Tick);
    assert_eq!(g.phase, Phase::Catch);
    take(&mut g, Guard);
    assert!((1..=12).contains(&g.op_die));
    assert_eq!(g.ap, 1);
    let left = g.mind;
    g.watch.stress = 4;
    assert_eq!(g.tension_penalty(), 10);
    g.stress(2, "测试");
    assert_eq!((g.mind, g.watch.stress), (left - 2, 2));
}

#[test]
fn stalking_continues_when_hidden_and_after_turn_two() {
    let mut g = lab(0);
    g.spot();
    g.wxh = 2;
    g.watch.anger = 5;
    g.watch.hidden = true;
    g.last_seen = 1;
    take(&mut g, End);
    take(&mut g, Tick);
    assert_eq!(g.wxh, 1);
    take(&mut g, Tick);
    assert!(g.seen && !g.watch.hidden);
    assert!(g.pressured() && g.last_seen == g.pos);
    let mut h = lab(0);
    assert!(!h.seen);
    take(&mut h, End);
    advance(&mut h);
    assert!(!h.seen);
    take(&mut h, End);
    advance(&mut h);
    assert!(h.seen);
}

#[test]
fn wet_clothes_and_sealing_are_real_tradeoffs() {
    let mut g = lab(2);
    g.pos = 2;
    g.daze = 2;
    let hp = g.hp;
    take(&mut g, Dive);
    assert_eq!((g.pool, g.hp, g.daze, g.watch.wet), (1, hp - 4, 0, 2));
    assert!(!g.can_sneak(Go(1)) && g.lamp().is_none());
    take(&mut g, End);
    advance(&mut g);
    assert_eq!(g.watch.wet, 1);
    assert!(!g.can_sneak(Go(1)));
    g.watch.stress = 3;
    take(&mut g, Bottle);
    assert_eq!(g.watch.stress, 1);
    g.watch.wet = 0;
    assert!(g.watch.sealed && g.lamp().is_none() && !has(&g, Bottle));
}

#[test]
fn duties_exactly_once_and_durable() {
    for rule in 0..=2 {
        let mut g = lab(4);
        g.rule = rule;
        g.pos = [1, 2, 0][rule as usize];
        g.wxh = 2;
        g.pool = if rule == 2 { 1 } else { 0 };
        assert!(!has(&g, Spare));
        g.noted = true;
        let moves = g.cards[MOV];
        take(&mut g, Spare);
        match rule {
            0 => assert!(!g.foot && g.hand),
            1 => assert!(g.foot && !g.hand && has(&g, Hook)),
            _ => assert_eq!(g.cards[MOV], moves + 1),
        }
        let mut saved: Game = serde_json::from_str(&frozen(&g)).unwrap();
        assert!(saved.spare && !saved.act(Spare));
        assert_eq!(g.ap, 1);
    }
}

#[test]
fn walls_reset_without_an_exit_counter_and_respect_order() {
    let mut g = lab(4);
    let rule = g.rule;
    for n in 1..=102 {
        take(&mut g, Leave);
        assert_eq!(g.rule, rule);
        assert!(g.log.len() <= 90);
        assert_eq!(
            (
                g.watch.loops,
                g.watch.echo,
                g.turn,
                g.pool,
                g.pos,
                g.result,
                g.ap
            ),
            (n, 1, 1, 0, 0, 0, 2)
        );
    }
    take(&mut g, Notice);
    assert!(g.watch.signed);
    take(&mut g, Leave);
    assert_eq!(g.result, 4);
    let mut late = lab(5);
    take(&mut late, Go(1));
    take(&mut late, Go(0));
    late.ap = 2;
    late.cards = late.b.actions();
    take(&mut late, Notice);
    assert!(!late.watch.signed);
    take(&mut late, Leave);
    assert_eq!(late.watch.echo, 1);
    for why in 2..=4 {
        let mut g = lab(4);
        g.watch.signed = true;
        match why {
            2 => g.book = true,
            3 => g.watch.ash = true,
            _ => {
                g.pos = 2;
                g.opened = true;
                g.pool = -1;
            }
        }
        take(&mut g, Leave);
        assert_eq!(g.watch.echo, why);
        assert_eq!(g.fx, Fx::Glitch);
        assert_eq!(g.watch.loops, 1);
        assert_eq!(g.phase, Phase::Play);
    }
}

#[test]
fn physical_loans_and_personal_inventory_do_not_collide() {
    let mut g = lab(4);
    g.pos = 1;
    g.watch.signed = true;
    take(&mut g, GetClip);
    assert!(g.borrowed_clip() && !g.shelf);
    assert_eq!(g.first_fault(), 2);
    take(&mut g, Return);
    assert!(g.shelf && !g.clip);
    assert_eq!(g.first_fault(), 0);
    let mut loan = lab(4);
    loan.pos = 1;
    loan.watch.signed = true;
    take(&mut loan, GetClip);
    loan.pos = 2;
    loan.wxh = 2;
    take(&mut loan, Bait);
    assert!(loan.shelf && !loan.clip && !loan.hand);
    assert_eq!(loan.first_fault(), 4);
    loan.pool = 1;
    assert_eq!(loan.first_fault(), 0);
    let mut h = Game::new(Build::new(4), 1, 31);
    h.pos = 1;
    h.watch.signed = true;
    h.watch.departed = true;
    take(&mut h, Study);
    assert!(h.carries_book());
    take(&mut h, Return);
    assert!(!h.carries_book() && h.book && h.clip && h.shelf);
    assert_eq!(h.first_fault(), 0);
    assert!(h.watch.returned);
    let mut f = lab(4);
    f.wxh = 0;
    f.watch.signed = true;
    take(&mut f, Light);
    assert_eq!(f.fx, Fx::Clang);
    assert!(f.watch.ash && !f.watch.spent_lamp);
    assert_eq!(f.first_fault(), 3);
    take(&mut f, Ash);
    assert_eq!(f.first_fault(), 0);
}

#[test]
fn followup_lamp_reaction_and_sound_are_single_use() {
    let mut g = lab(4);
    g.wxh = 0;
    let mut c = Cues::default();
    take(&mut g, End);
    take(&mut g, Tick);
    assert_eq!(g.phase, Phase::Catch);
    assert_eq!(c.update(&g, Tick, false), Some(1));
    assert_eq!(c.update(&g, Tick, true), None);
    take(&mut g, Light);
    assert_eq!(c.update(&g, Light, true), Some(2));
    assert!(g.watch.ash && g.watch.spent_lamp);
    assert_eq!(g.ap, 1);
    assert_eq!(g.daze, 3);
    assert_eq!(g.outlook()[0], "停手");
    advance(&mut g);
    assert_eq!(g.daze, 2);
    assert!(g.lamp().is_none());
    take(&mut g, Ash);
    take(&mut g, End);
    advance(&mut g);
    take(&mut g, End);
    advance(&mut g);
    assert_eq!(g.daze, 0);
    assert!(g.hand && g.foot && g.seen);
    let mut c = Cues::default();
    assert_eq!(c.update(&g, Tick, false), Some(0));
}

#[test]
fn confiscation_hook_return_and_lucky_retry() {
    let mut g = lab(0);
    g.pos = 2;
    g.wxh = 2;
    take(&mut g, Hook);
    assert!(g.rod_lost && !g.hand && !g.alerted);
    g.watch.hidden = true;
    take(&mut g, Tie);
    assert!(g.tied && !g.rod_lost);
    let mut found = false;
    for seed in 1..=120 {
        let mut h = Game::new(Build::new(6), 0, seed);
        h.wxh = 2;
        h.pos = 2;
        take(&mut h, Hook);
        assert!(!h.rod_lost && !h.hand && h.lucky);
        if h.phase == Phase::Retry {
            take(&mut h, Retry);
            assert!(h.reroll && h.phase == Phase::Play);
            assert!(!h.act(Retry));
            found = true;
            break;
        }
    }
    assert!(found)
}

#[test]
fn legacy_saves_and_all_six_results() {
    let mut g = lab(5);
    take(&mut g, Go(1));
    take(&mut g, Go(2));
    let mut j = serde_json::to_value(&g).unwrap();
    for key in ["ap", "watch", "rescue_by", "rule", "last_seen"] {
        j.as_object_mut().unwrap().remove(key);
    }
    j["b"].as_object_mut().unwrap().remove("nightmare");
    let old: Game = serde_json::from_value(j).unwrap();
    assert!(old.valid());
    assert_eq!(
        (old.rule, old.trail(), old.ap, old.watch.loops),
        (0, 2, 2, 0)
    );
    for i in 1..=6 {
        let mut g = lab(5);
        g.watch.signed = true;
        if i <= 4 {
            if i <= 2 {
                g.pool = 1;
            }
            if i == 1 || i == 3 {
                g.book = true;
                g.watch.returned = true;
            }
            if i == 1 {
                take(&mut g, Identify);
            }
            if i == 2 {
                g.pos = 2;
                g.opened = true;
            }
            take(&mut g, Leave);
        } else {
            if i == 5 {
                g.sp = 1;
                g.soap = true
            } else {
                g.mind = 1
            }
            take(&mut g, End);
            advance(&mut g);
        }
        assert_eq!(g.result, i);
        assert_eq!(g.phase, Phase::Done);
        assert!(g.outlook().iter().all(|s| s.is_empty()));
        assert!(!g.ending().is_empty() && !g.act(Leave));
    }
}

#[test]
fn forecast_is_readonly_and_does_not_leak_hidden_patrol() {
    let mut g = lab(0);
    let before = frozen(&g);
    assert!(!g.read_intent());
    assert!(g.outlook().iter().all(|s| s.is_empty()));
    assert_eq!(before, frozen(&g));
    take(&mut g, Notice);
    assert!(g.outlook()[0].contains("池边"));
    g.phase = Phase::Retry;
    assert!(g.outlook()[0].contains("重试"));
    assert!(g.outlook()[1..].iter().all(|s| s.is_empty()));
    g.phase = Phase::Catch;
    assert!(g.outlook()[0].contains("抓捕"));
    assert!(g.outlook()[1..].iter().all(|s| s.is_empty()));
}

#[test]
fn randomized_legal_play_never_bypasses_limits_or_locks() {
    let mut x = 19u64;
    let mut random = || {
        x = x.wrapping_mul(2862933555777941757).wrapping_add(3037000493);
        (x >> 16) as usize
    };
    for n in 0..3400 {
        let mut b = Build::new(n % 7);
        b.hard = n % 3 > 0;
        b.nightmare = n % 3 == 2;
        let mut g = Game::new(b, n % 4, (random() as u64) | 1);
        for _ in 0..160 {
            if g.phase == Phase::Done || g.watch.loops > 0 {
                break;
            }
            let mut actions = g.offers().iter().map(|o| o.act).collect::<Vec<_>>();
            match g.phase {
                Phase::Play => {
                    actions.push(End);
                    for i in 0..g.t.len() {
                        if g.trick_valid(i) {
                            actions.push(Trick(i as u8))
                        }
                        if g.can_push() {
                            actions.push(Push(i as u8))
                        }
                        if !g.tech {
                            actions.push(Discard(i as u8))
                        }
                        if g.swap > 0 && g.turn == 1 {
                            actions.push(Swap(i as u8))
                        }
                    }
                }
                Phase::Teacher => actions.push(Tick),
                _ => {}
            }
            assert!(!actions.is_empty(), "{n} {:?}", g.phase);
            let a = actions[random() % actions.len()];
            let stealth = g.can_sneak(a) && random() % 2 == 0;
            assert!(g.act_mode(a, stealth), "game {n} {a:?}");
            assert!(g.valid() && g.ap <= 2 && g.hp >= 0 && g.mind >= 0 && g.sp >= 0);
            let mut deck = [0; 9];
            for &k in g.t.iter().chain(&g.deck).chain(&g.scrap) {
                deck[k as usize] += 1;
            }
            assert_eq!(deck, [2; 9]);
        }
        assert!(g.phase == Phase::Done || g.watch.loops > 0);
    }
}
