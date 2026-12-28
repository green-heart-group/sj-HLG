//! Positional one-shot effects and non-looping school ambience. 44.1 kHz stereo.
//! The audio thread only receives events. It never modifies device/system volume.
use crate::game::Fx;
use std::{mem, ptr, sync::mpsc, thread, time::Duration};
use winapi::{
    shared::mmreg::WAVEFORMATEX,
    um::{mmeapi::*, mmsystem::*},
};
const SR: usize = 44100;
const RATE: f32 = SR as f32;
pub const ALL: [Fx; 20] = [
    Fx::Tap,
    Fx::Page,
    Fx::Walk,
    Fx::Draw,
    Fx::Hit,
    Fx::Clang,
    Fx::Pour,
    Fx::Rescue,
    Fx::Die,
    Fx::Flame,
    Fx::Seal,
    Fx::Foot,
    Fx::Knock,
    Fx::Latch,
    Fx::Fail,
    Fx::Pass,
    Fx::Defend,
    Fx::Bell,
    Fx::Glitch,
    Fx::Whisper,
];
const CRY: usize = ALL.len();
const PULSE: usize = CRY + 3;
const DRIP: usize = PULSE + 1;
const RATTLE: usize = DRIP + 1;
const THUNDER: usize = RATTLE + 1;
const CREEP: usize = THUNDER + 1;
const PURSUIT: usize = CREEP + 1;
const ECHO_WALK: usize = PURSUIT + 1;
const COUNT: usize = ECHO_WALK + 3;
const SHOE_FRAMES: usize = 15435;
const SOLES: &[u8; SHOE_FRAMES * 6 * 2] = include_bytes!("../voice/wet-steps.pcm");
const VOICES: usize = 20;
fn sine(cycles: f32) -> f32 {
    (cycles * std::f32::consts::TAU).sin()
}
fn amp(v: u8) -> f32 {
    (v.min(100) as f32) * 0.01
}
fn frames(t: f32) -> usize {
    (t * RATE) as usize
}
struct Random(u32);
impl Random {
    #[inline]
    fn unit(&mut self) -> f32 {
        let x = &mut self.0;
        *x ^= *x << 13;
        *x ^= *x >> 17;
        *x ^= *x << 5;
        *x as f32 / 4_294_967_296.
    }
    #[inline]
    fn next(&mut self) -> f32 {
        2. * self.unit() - 1.
    }
}
fn env(t: f32, rise: f32, decay: f32) -> f32 {
    if t <= 0. {
        0.
    } else {
        let a = (t / rise).min(1.);
        a * a * (3. - 2. * a) * (-t * decay).exp()
    }
}
// Sum causal, inharmonic decays, rubs and impacts. No sequencer or music track.
struct Foley {
    buf: Vec<f32>,
    rng: Random,
}
impl Foley {
    fn new(length: f32, seed: u32) -> Self {
        Self {
            buf: vec![0.; frames(length)],
            rng: Random(0x344991bd ^ (seed * 51783)),
        }
    }
    fn rub(&mut self, at: f32, span: f32, rise: f32, gain: f32, lo: f32, hi: f32) {
        let (mut a, mut b) = (0., 0.);
        let k1 = 1. - (-std::f32::consts::TAU * lo / RATE).exp();
        let k2 = 1. - (-std::f32::consts::TAU * hi / RATE).exp();
        let norm = (k2 - k1).max(0.005).sqrt().recip();
        let from = frames(at);
        let end = (from + frames(span)).min(self.buf.len());
        for i in from..end {
            let t = (i - from) as f32 / RATE;
            let z = self.rng.next();
            a += (z - a) * k1;
            b += (z - b) * k2;
            let cutoff = ((end - i) as f32 / 185.).min(1.);
            self.buf[i] += (b - a) * gain * norm * env(t, rise, 4.35 / span) * cutoff;
        }
    }
    fn ring(&mut self, at: f32, hz: f32, damp: f32, gain: f32, rise: f32, sweep: f32) {
        let from = frames(at);
        let end = (from + frames(9. / damp)).min(self.buf.len());
        let mut c = 0.;
        let fall = (-26. / RATE).exp();
        let mut det = sweep;
        for i in from..end {
            let t = (i - from) as f32 / RATE;
            c += (hz + det) / RATE;
            det *= fall;
            self.buf[i] += gain * sine(c) * env(t, rise, damp);
        }
    }
    fn tap(&mut self, at: f32, pitch: f32, gain: f32, decay: f32) {
        self.rub(at, 0.031, 0.0008, gain * 0.38, 330., 4800.);
        for (partial, damp, a) in [
            (1., 1., 0.53),
            (1.73, 1.53, 0.27),
            (3.47, 2.8, 0.16),
            (5.97, 3.2, 0.09),
        ] {
            self.ring(at, pitch * partial, decay * damp, a * gain, 0.00135, 0.);
        }
    }
    fn drops(&mut self, at: f32, width: f32, n: usize, mag: f32) {
        for _ in 0..n {
            let r = self.rng.unit();
            let d = at + width * r;
            let pitch = 340. + 1150. * self.rng.unit();
            let a = mag * (0.34 + 0.66 * self.rng.unit()) * (1. - 0.65 * r);
            self.ring(
                d,
                pitch * 1.39,
                27. + pitch * 0.021,
                a,
                0.002,
                -pitch * 0.67,
            );
            self.rub(d, 0.039, 0.0013, a * 0.45, 940., 4700.);
        }
    }
    fn step(&mut self, d: f32, heel: bool, pitch: f32, mag: f32) {
        // heel strike, weight transfer, sole flex, scuff
        let k = if heel { 1. } else { 0.46 };
        self.tap(d, if heel { 525. } else { 229. }, mag * k * 0.66, 55.);
        self.rub(d, 0.168, 0.005, mag * 0.34, 44., 315.);
        self.ring(
            d + 0.002,
            if heel { 84. } else { 118. },
            18.,
            mag * 0.45,
            0.007,
            132. * pitch,
        );
        self.rub(d + 0.032, 0.191, 0.015, 0.26 * mag, 180., 1120.);
        self.tap(
            d + if heel { 0.063 } else { 0.048 },
            289. * pitch,
            mag * k * 0.49,
            43.,
        );
        self.rub(d + 0.138, 0.147, 0.03, mag * 0.11, 1140., 4880.);
        self.ring(d + 0.013, 52. * pitch, 11., mag * 0.113, 0.008, 7.);
    }
    fn finish(mut self, target: f32) -> Vec<f32> {
        let n = self.buf.len();
        let mut dc = 0.;
        let mut peak = 0.0f32;
        for (i, s) in self.buf.iter_mut().enumerate() {
            dc += 0.0024 * (*s - dc);
            *s = (*s - dc) * (i as f32 / 19.).min(1.) * ((n - i - 1) as f32 / 441.).min(1.);
            peak = peak.max(s.abs());
        }
        if peak > 0.0001 {
            for s in &mut self.buf {
                *s *= target / peak
            }
        }
        self.buf
    }
}
fn render(fx: Fx) -> Vec<f32> {
    use Fx::*;
    let len = match fx {
        Tap => 0.125,
        Page | Draw | Seal | Die | Defend => 0.56,
        Walk | Hit | Latch | Knock | Glitch => 0.72,
        Foot | Pour => 0.98,
        Flame | Rescue | Clang => 1.42,
        Bell => 1.65,
        Whisper => 1.93,
        Pass | Fail => 2.56,
    };
    let mut f = Foley::new(len, fx as u32);
    let level = match fx {
        Tap => {
            f.tap(0., 308., 0.45, 105.);
            f.rub(0.008, 0.081, 0.01, 0.12, 590., 3280.);
            0.215
        }
        Page => {
            f.rub(0., 0.33, 0.056, 0.49, 280., 4750.);
            f.rub(0.10, 0.26, 0.032, 0.33, 1200., 5700.);
            for (t, a) in [(0.023, 0.72), (0.081, 0.49), (0.166, 0.36), (0.224, 0.25)] {
                f.rub(t, 0.045, 0.002, a * 0.21, 780., 6500.)
            }
            f.tap(0.244, 178., 0.22, 66.);
            0.31
        }
        Draw => {
            for (i, t) in [0.028, 0.104, 0.189].into_iter().enumerate() {
                let k = 1. - i as f32 * 0.11;
                f.rub(t, 0.134, 0.012, 0.45 * k, 730., 5280.);
                f.rub(t + 0.014, 0.108, 0.015, 0.21, 225., 803.);
                f.tap(t + 0.049, 375. * k, 0.32, 86.);
            }
            f.tap(0.29, 235., 0.3, 56.);
            0.33
        }
        Walk => {
            f.step(0.002, false, 1.09, 0.85);
            f.step(0.262, false, 0.94, 0.96);
            0.47
        }
        Foot => {
            f.step(0.04, true, 0.93, 0.75);
            f.step(0.465, true, 1.02, 1.08);
            f.ring(0.457, 66., 7., 0.14, 0.013, 29.);
            0.59
        }
        Hit => {
            f.rub(0., 0.18, 0.046, 0.41, 58., 690.);
            f.rub(0.063, 0.166, 0.002, 0.67, 85., 1083.);
            f.tap(0.067, 257., 0.63, 45.);
            f.ring(0.068, 48., 11., 0.87, 0.0025, 159.);
            f.ring(0.11, 114., 16., 0.26, 0.012, 24.);
            0.74
        }
        Defend => {
            f.rub(0., 0.264, 0.032, 0.36, 432., 4010.);
            f.tap(0.071, 295., 0.48, 62.);
            f.ring(0.072, 93., 23., 0.55, 0.003, 185.);
            f.rub(0.089, 0.212, 0.007, 0.43, 130., 1890.);
            0.53
        }
        Clang => {
            for (d, k) in [(0.042, 1.), (0.154, 0.49), (0.245, 0.24)] {
                f.rub(d, 0.046, 0.0015, k * 0.41, 420., 6900.);
                for (hz, damp, mag) in [
                    (415., 12., 0.37),
                    (1068., 8., 0.29),
                    (1213., 7., 0.13),
                    (1961., 15., 0.16),
                    (3107., 23., 0.06),
                ] {
                    f.ring(d, hz, damp, mag * k, 0.001, 8.);
                }
            }
            0.49
        }
        Pour => {
            f.rub(0., 0.641, 0.037, 0.34, 206., 1480.);
            f.rub(0.147, 0.54, 0.032, 0.36, 493., 3810.);
            f.drops(0.008, 0.59, 21, 0.25);
            f.drops(0.63, 0.17, 4, 0.11);
            0.42
        }
        Rescue => {
            f.rub(0., 0.226, 0.047, 0.25, 1420., 6200.);
            f.tap(0.138, 496., 0.42, 80.);
            f.rub(0.223, 0.864, 0.08, 0.64, 57., 970.);
            f.rub(0.28, 0.671, 0.024, 0.51, 730., 4150.);
            f.drops(0.295, 0.55, 76, 0.233);
            f.drops(0.88, 0.315, 8, 0.183);
            f.ring(0.298, 76., 14., 0.43, 0.013, 59.);
            f.ring(0.77, 1205., 6., 0.123, 0.022, 0.);
            0.60
        }
        Die => {
            for (i, d) in [0., 0.089, 0.153, 0.201, 0.24, 0.276, 0.304, 0.329]
                .into_iter()
                .enumerate()
            {
                let q = f.rng.next();
                f.tap(d, 593. + 146. * q, 0.62 * (1. - i as f32 * 0.092), 86.);
                f.rub(d + 0.001, 0.042, 0.001, 0.133, 90., 336.);
            }
            0.496
        }
        Flame => {
            f.rub(0., 0.147, 0.014, 0.59, 1620., 7450.);
            f.tap(0.038, 965., 0.33, 86.);
            f.rub(0.103, 0.9, 0.068, 0.61, 37., 344.);
            f.rub(0.148, 0.91, 0.14, 0.31, 436., 1930.);
            f.ring(0.164, 61., 9., 0.34, 0.024, 99.);
            for _ in 0..31 {
                let d = 0.19 + f.rng.unit() * 0.97;
                let gain = (1.24 - d) * (0.068 + f.rng.unit() * 0.12);
                f.rub(d, 0.022, 0.001, gain, 1100., 5870.)
            }
            0.565
        }
        Seal => {
            f.rub(0., 0.177, 0.025, 0.21, 215., 2410.);
            f.tap(0.076, 180., 0.77, 43.);
            f.ring(0.079, 78., 13., 0.58, 0.003, 56.);
            f.tap(0.181, 356., 0.24, 66.);
            0.57
        }
        Knock => {
            for d in [0., 0.189] {
                f.tap(d, 223., 0.79, 25.);
                f.ring(d, 89., 13., 0.48, 0.003, 56.);
                f.rub(d + 0.005, 0.084, 0.003, 0.245, 180., 1100.)
            }
            0.51
        }
        Latch => {
            f.tap(0., 621., 0.55, 36.);
            f.tap(0.047, 802., 0.28, 55.);
            f.rub(0.086, 0.35, 0.046, 0.41, 130., 1680.);
            f.tap(0.189, 188., 0.84, 28.);
            f.ring(0.198, 67., 10., 0.37, 0.007, 37.);
            0.52
        }
        Fail => {
            f.rub(0., 2.48, 0.119, 0.63, 29., 179.);
            f.ring(0.035, 44., 1.83, 0.32, 0.05, 83.);
            f.drops(0.244, 0.92, 45, 0.084);
            f.rub(0.26, 1.93, 0.14, 0.22, 258., 648.);
            0.56
        }
        Bell | Pass => {
            let leave = fx == Pass;
            for (d, gain) in [(0., 0.78), (0.216, 0.60)] {
                let hz = if leave { 0.82 } else { 1.0 };
                f.tap(d, 361., 0.32, 64.);
                for (pitch, damp, vol) in [
                    (498., 6.8, 0.23),
                    (791., 4.37, 0.31),
                    (796., 5.5, 0.19),
                    (1342., 5.43, 0.12),
                    (2155., 7.24, 0.063),
                    (3048., 10.75, 0.022),
                ] {
                    f.ring(
                        d,
                        pitch * hz,
                        if leave { damp * 0.59 } else { damp },
                        vol * gain,
                        0.002,
                        0.,
                    );
                }
            }
            if leave {
                f.rub(0.7, 1.74, 0.18, 0.094, 68., 812.);
                f.tap(0.65, 145., 0.19, 26.)
            }
            0.43
        }
        Glitch => {
            f.tap(0.0, 350., 0.87, 53.);
            f.tap(0.087, 171., 0.59, 54.);
            for dd in [0.051, 0.089, 0.245, 0.392] {
                f.rub(dd, 0.051, 0.002, 0.35, 512., 5930.);
                f.ring(dd, 107., 20., 0.25, 0.003, -8.)
            }
            0.49
        }
        Whisper => {
            f.rub(0., 1.87, 0.39, 0.42, 89., 348.);
            f.rub(0.165, 1.22, 0.225, 0.39, 442., 1630.);
            f.rub(0.505, 1.024, 0.104, 0.25, 1345., 5300.);
            f.rub(0.63, 1.23, 0.138, 0.26, 56., 422.);
            0.29
        }
    };
    f.finish(level)
}

fn environment_effect(index: usize) -> Vec<f32> {
    let mut f = Foley::new(if index == THUNDER { 4.5 } else { 1.34 }, index as u32);
    let peak = match index {
        PULSE => {
            for (dt, g) in [(0., 1.), (0.19, 0.61)] {
                f.ring(dt, 62., 21., 0.58 * g, 0.012, 72.);
                f.rub(dt, 0.22, 0.007, 0.37 * g, 52., 187.);
            }
            0.20
        }
        DRIP => {
            f.drops(0., 0.025, 3, 0.4);
            f.drops(0.092, 0.027, 2, 0.17);
            f.rub(0.013, 0.41, 0.013, 0.31, 476., 2413.);
            0.148
        }
        RATTLE => {
            f.rub(0.0, 0.75, 0.13, 0.52, 180., 540.);
            f.rub(0.19, 0.59, 0.15, 0.25, 1170., 2460.);
            f.tap(0.388, 397., 0.044, 19.);
            0.141
        }
        // A crouched student rolls weight onto their toes, leaving just fabric
        // and rubber on the floor. The teacher's hard shoes stay distinct.
        CREEP => {
            for (d, g) in [(0., 0.81), (0.304, 0.98)] {
                f.rub(d, 0.195, 0.032, g * 0.38, 72., 417.);
                f.ring(d + 0.011, 102., 21., 0.34 * g, 0.025, 38.);
                f.rub(d + 0.064, 0.182, 0.033, 0.13 * g, 319., 1260.);
                f.rub(d + 0.159, 0.153, 0.041, 0.084 * g, 697., 1990.);
            }
            0.146
        }
        pair if pair >= ECHO_WALK => {
            // Three pairs of damp shoes: preserve the measured transients, add
            // sole flex, a restrained tile reflection and tiny trailing drips.
            let n = pair - ECHO_WALK;
            let gap = [0.455, 0.426, 0.468][n];
            for (i, (d, g)) in [(0.005, 0.84), (gap, 0.98)].into_iter().enumerate() {
                let end = SHOE_FRAMES * (n * 2 + i + 1) * 2;
                let base = frames(d);
                for (k, xy) in SOLES[end - 2 * SHOE_FRAMES..end]
                    .chunks_exact(2)
                    .enumerate()
                {
                    let v = i16::from_le_bytes([xy[0], xy[1]]) as f32 / 32768.;
                    f.buf[base + k] += v * g;
                    f.buf[base + k + 721] += v * g * 0.11;
                }
                f.ring(d + 0.004, 97. + i as f32 * 9., 21., g * 0.16, 0.004, 113.);
                f.rub(d + 0.017, 0.135, 0.012, 0.10 * g, 125., 722.);
                f.rub(d + 0.049, 0.106, 0.008, 0.090 * g, 350., 2400.);
                f.drops(d + 0.087, 0.062, 3, 0.083 * g);
                f.rub(d + 0.122, 0.14, 0.022, 0.082 * g, 1090., 3290.);
            }
            0.48
        }
        PURSUIT => {
            // Accelerate the spacing without raising the pitch of the shoe.
            f.step(0.021, true, 1.02, 0.63);
            f.step(0.294, true, 0.94, 0.88);
            f.step(0.538, true, 1.05, 1.11);
            f.ring(0.537, 61., 8., 0.16, 0.011, 32.);
            f.rub(0.572, 0.302, 0.048, 0.18, 238., 1375.);
            0.62
        }
        _ => {
            f.rub(0., 3.4, 0.47, 0.79, 31., 143.);
            f.rub(0.54, 3.19, 0.33, 0.50, 47., 228.);
            f.rub(0.79, 1.32, 0.23, 0.12, 187., 883.);
            0.22
        }
    };
    f.finish(peak)
}
fn cry(data: &[u8], id: usize) -> Vec<f32> {
    let mut buf = Vec::with_capacity(data.len() / 2);
    let mut dc = 0.;
    let mut air = 0.;
    for bytes in data.chunks_exact(2) {
        let x = i16::from_le_bytes([bytes[0], bytes[1]]) as f32 / 32768.;
        // Remove DC/subsonics and take the brittle edge off the close-miked cry.
        dc += 0.0062 * (x - dc);
        air += 0.65 * (x - dc - air);
        buf.push(air);
    }
    let mut peak = 0.0_f32;
    let mut energy = 0.0_f64;
    for &s in &buf {
        peak = peak.max(s.abs());
        energy += (s * s) as f64;
    }
    let rms = (energy / buf.len().max(1) as f64).sqrt() as f32;
    let gain = ([0.113, 0.146, 0.124][id] / rms.max(0.03)).min(0.715 / peak.max(0.1));
    let n = buf.len();
    for (i, v) in buf.iter_mut().enumerate() {
        *v *= gain * (i as f32 / 320.).min(1.) * ((n - i - 1) as f32 / 1370.).min(1.)
    }
    buf
}
// Two shorter wall paths and four damped reflections on mutually prime delays.
// Delay taps are read before writing so the ring is stable at all room sizes.
const SPACE: usize = 8192;
struct Room {
    l: Vec<f32>,
    r: Vec<f32>,
    i: usize,
    a: f32,
    b: f32,
}
impl Room {
    fn new() -> Self {
        Self {
            l: vec![0.; SPACE],
            r: vec![0.; SPACE],
            i: 0,
            a: 0.,
            b: 0.,
        }
    }
    fn reset(&mut self) {
        self.l.fill(0.);
        self.r.fill(0.);
        self.i = 0;
        self.a = 0.;
        self.b = 0.;
    }
    #[inline]
    fn step(&mut self, l: f32, r: f32) -> (f32, f32) {
        let t = self.i;
        let pos = |d: usize| (t + SPACE - d) & (SPACE - 1);
        let (x, y) = (
            self.r[pos(3727)] * 0.28 + self.l[pos(2251)] * 0.27,
            self.l[pos(4421)] * 0.32 + self.r[pos(2647)] * 0.21,
        );
        self.a += 0.298 * (x - self.a);
        self.b += 0.259 * (y - self.b);
        let (lwet, rwet) = (
            self.l[pos(769)] * 0.34 + self.r[pos(1279)] * 0.22 + self.b * 0.96,
            self.r[pos(971)] * 0.32 + self.l[pos(1543)] * 0.20 + self.a * 0.91,
        );
        self.l[t] = l + self.a;
        self.r[t] = r + self.b;
        self.i = (t + 1) & (SPACE - 1);
        (lwet, rwet)
    }
}
struct Voice {
    idx: usize,
    p: f32,
    step: f32,
    delay: usize,
    left: f32,
    right: f32,
    send: f32,
}
impl Voice {
    fn new(idx: usize, pitch: f32, pan: f32, dry: f32, wet: f32, delay: usize) -> Self {
        let l = (1. - pan.clamp(-0.9, 0.9)).sqrt();
        let r = (1. + pan.clamp(-0.9, 0.9)).sqrt();
        Self {
            idx,
            p: 0.,
            step: pitch,
            delay,
            left: dry * l,
            right: dry * r,
            send: wet,
        }
    }
    #[inline]
    fn next(&mut self, sound: &[f32]) -> f32 {
        if self.delay > 0 {
            self.delay -= 1;
            return 0.;
        }
        let i = self.p as usize;
        let blend = self.p - i as f32;
        self.p += self.step;
        if i + 1 >= sound.len() {
            return 0.;
        }
        sound[i] + (sound[i + 1] - sound[i]) * blend
    }
    fn done(&self, sound: &[f32]) -> bool {
        self.p as usize + 1 >= sound.len()
    }
}
struct CryVoice {
    kind: usize,
    pos: usize,
    from: f32,
    to: f32,
    delay: usize,
}
impl CryVoice {
    fn new(kind: usize, g: f32, delay: usize) -> Self {
        Self {
            kind,
            pos: 0,
            from: 0.,
            to: g,
            delay,
        }
    }
    fn next(&mut self, s: &[f32]) -> f32 {
        if self.delay > 0 {
            self.delay -= 1;
            return 0.;
        }
        self.from += (self.to - self.from) * 0.005;
        let x = s.get(self.pos).copied().unwrap_or(0.) * self.from;
        self.pos += 1;
        x
    }
}
const FADE: usize = 2426;
pub enum Event {
    Sfx(Fx),
    Mix(u8, u8),
    /// Kind 0 = discovery, 1 = reach, 2 = recoil. Level is relative to master.
    /// A zero level flushes both the current cry and its room tail.
    Cry(u8, u8),
    /// Reorient the world bed when the student looks back. Keep cards in hand.
    Facing(bool),
    Escort,
    /// Absolute state, never an audio trigger. Safe to resend each frame.
    Pressure {
        stress: u8,
        anger: u8,
        hidden: bool,
    },
    /// 0 courtyard, 1 corridor, 2 lab, 3 teacher phase, 4 outage, 5 outcome
    Stage(u8),
    Done,
}
pub struct Sound {
    tx: mpsc::Sender<Event>,
    join: Option<thread::JoinHandle<()>>,
}
impl Sound {
    pub fn start() -> Self {
        let (tx, rx) = mpsc::channel();
        let join = thread::Builder::new()
            .name("HLG audio".to_owned())
            .spawn(move || unsafe { stream(rx) })
            .ok();
        Self { tx, join }
    }
    pub fn event(&self, evt: Event) {
        let _ = self.tx.send(evt);
    }
}
impl Drop for Sound {
    fn drop(&mut self) {
        let _ = self.tx.send(Event::Done);
        if let Some(j) = self.join.take() {
            let _ = j.join();
        }
    }
}
#[derive(Default)]
struct Pressure {
    stress: u8,
    anger: u8,
    hidden: bool,
    tension: f32,
    threat: f32,
    cover: f32,
    focus_until: usize,
    focus: f32,
}
impl Pressure {
    #[inline]
    fn step(&mut self, time: usize) {
        // Brief onsets, longer recovery. At 6 the game reports the post-panic
        // state (2). Let the heart settle instead of immediately changing gear.
        let target = self.stress as f32 * 0.2;
        let ease = |v: f32, goal: f32, rate: f32| {
            if (v - goal).abs() < 0.00001 {
                goal
            } else {
                v + (goal - v) * rate
            }
        };
        self.tension = ease(
            self.tension,
            target,
            if target > self.tension {
                0.000087
            } else {
                0.000024
            },
        );
        self.threat = ease(self.threat, self.anger as f32 / 6., 0.000068);
        self.cover = ease(self.cover, self.hidden as u8 as f32, 0.000155);
        self.focus = if time < self.focus_until {
            ease(self.focus, 1., 0.006)
        } else {
            ease(self.focus, 0., 0.00021)
        };
    }
}
// Dry, head-centred air. The in-breath is narrower and brighter. The out-breath
// is longer, softer and darker. Independent noise avoids repeating a sample or
// altering the placement of the rain or the pitch of the dice.
struct Breath {
    rng: Random,
    phase: f32,
    speed: f32,
    bass: f32,
    mid: f32,
    air: f32,
    flutter: f32,
}
impl Breath {
    fn new() -> Self {
        Self {
            rng: Random(0x85f4eda1),
            phase: 0.,
            speed: 1.,
            bass: 0.,
            mid: 0.,
            air: 0.,
            flutter: 0.,
        }
    }
    #[inline]
    fn step(&mut self, p: &Pressure) -> f32 {
        let gain = 0.098 * p.cover + 0.158 * p.tension + 0.027 * p.threat;
        if gain < 0.0001 {
            self.phase = 0.;
            return 0.;
        }
        self.phase += self.speed * (0.238 + 0.19 * p.tension + 0.036 * p.threat) / RATE;
        if self.phase >= 1. {
            self.phase -= 1.;
            self.speed = 1. + self.rng.next() * 0.064;
        }
        let x = self.rng.next();
        self.bass += (x - self.bass) * 0.038;
        self.mid += (x - self.mid) * 0.115;
        self.air += (x - self.air) * 0.245;
        self.flutter += (x - self.flutter) * 0.0018;
        let (u, flow) = if self.phase < 0.4 {
            (
                self.phase / 0.395,
                (self.air - self.mid) * 0.56 + (self.mid - self.bass) * 0.43,
            )
        } else {
            ((self.phase - 0.438) / 0.50, (self.mid - self.bass) * 0.84)
        };
        let envelope = (4. * u * (1. - u)).max(0.);
        gain * envelope * envelope * flow * (1. + self.flutter * (4.6 + 6. * p.tension))
    }
}
struct Weather {
    rng: Random,
    lo_l: f32,
    lo_r: f32,
    mid_l: f32,
    mid_r: f32,
    hi_l: f32,
    hi_r: f32,
    rain: f32,
    fan: f32,
    buzz: f32,
    wet: f32,
    wind: f32,
    intercom: f32,
    mod1: f32,
    mod2: f32,
    mod3: f32,
}
impl Weather {
    fn new() -> Self {
        Self {
            rng: Random(0x5a05666f),
            lo_l: 0.,
            lo_r: 0.,
            mid_l: 0.,
            mid_r: 0.,
            hi_l: 0.,
            hi_r: 0.,
            rain: 0.,
            fan: 0.,
            buzz: 0.,
            wet: 0.,
            wind: 0.,
            intercom: 0.,
            mod1: 0.,
            mod2: 0.,
            mod3: 0.,
        }
    }
    #[inline]
    fn step(&mut self, stage: usize, t: usize, p: &Pressure) -> (f32, f32) {
        let (l, r) = (self.rng.next(), self.rng.next());
        self.lo_l += 0.011 * (l - self.lo_l);
        self.lo_r += 0.012 * (r - self.lo_r);
        self.mid_l += 0.151 * (l - self.mid_l);
        self.mid_r += 0.139 * (r - self.mid_r);
        self.hi_l += 0.643 * (l - self.hi_l);
        self.hi_r += 0.614 * (r - self.hi_r);
        self.rain += 0.00013 * ([0.09, 0.067, 0.036, 0.027, 0.037, 0.053][stage] - self.rain);
        self.wind += 0.000058 * ([0.214, 0.154, 0.077, 0.113, 0.165, 0.135][stage] - self.wind);
        self.buzz += 0.00074 * ([0., 0.0055, 0.0095, 0.006, 0., 0.][stage] - self.buzz);
        self.wet += 0.00013 * ([0.19, 0.38, 0.55, 0.60, 0.69, 0.31][stage] - self.wet);
        // Slow random modulation without a short repetitive rain loop.
        if t & 2047 == 0 {
            self.mod2 = self.rng.next();
        }
        self.mod1 += 0.0001 * (self.mod2 - self.mod1);
        self.mod3 += 0.000017 * (self.mod1 - self.mod3);
        let phi = (t % (SR / 50)) as f32 / ((SR / 50) as f32);
        let hum = (sine(phi) * 0.51 + sine(phi * 2.) * 0.72 + sine(phi * 4. + 0.27) * 0.17)
            * self.buzz
            * (1. + 0.23 * self.mod1);
        self.intercom += 0.007 * (self.lo_l + self.lo_r - self.intercom);
        self.fan += 0.0009 * (self.intercom - self.fan);
        // Under the table the window loses treble. As stress rises, outside
        // sounds recede and the ventilation rumble becomes more prominent.
        let rumble = (self.intercom - self.fan)
            * (1. + 0.37 * self.mod3)
            * self.wind
            * (1. + 0.32 * p.threat + 0.22 * p.tension);
        let outside = self.rain
            * (1. + 0.24 * self.mod3 + 0.094 * self.mod1)
            * (1. - 0.35 * p.tension - 0.21 * p.cover);
        let bright = 1. - 0.69 * p.cover - 0.24 * p.tension;
        let hum = hum * (1. - 0.17 * p.cover - 0.32 * p.tension);
        let rs = (self.mid_l - self.lo_l) * 0.48 + (self.hi_l - self.mid_l) * 0.15 * bright;
        let ls = (self.mid_r - self.lo_r) * 0.51 + (self.hi_r - self.mid_r) * 0.11 * bright;
        // In the lab the windows are on the player's left.
        (
            (rs + ls * 0.145) * outside + rumble + hum,
            (ls + rs * 0.15) * outside * (1. - self.wet * 0.48) + rumble * 0.927 + hum * 0.76,
        )
    }
}
pub struct Mixer {
    samples: Vec<Vec<f32>>,
    voices: Vec<Voice>,
    cry: Option<CryVoice>,
    previous: Option<CryVoice>,
    fade: usize,
    duck: f32,
    time: usize,
    rng: Random,
    weather: Weather,
    pressure: Pressure,
    breath: Breath,
    pulse_rng: Random,
    last: [usize; COUNT],
    pulse: usize,
    drip: usize,
    wind: usize,
    volume: f32,
    goal: f32,
    env: u8,
    stage: Option<u8>,
    back: bool,
    yaw: f32,
    walker: usize,
    room: Room,
}
impl Mixer {
    pub fn new() -> Self {
        let mut bank: Vec<_> = ALL.iter().copied().map(render).collect();
        bank.push(cry(include_bytes!("../voice/notice.pcm"), 0));
        bank.push(cry(include_bytes!("../voice/grab.pcm"), 1));
        bank.push(cry(include_bytes!("../voice/repel.pcm"), 2));
        bank.extend((PULSE..COUNT).map(environment_effect));
        Self {
            samples: bank,
            voices: Vec::with_capacity(VOICES),
            cry: None,
            previous: None,
            fade: 0,
            duck: 0.,
            time: 0,
            rng: Random(0x23130113),
            weather: Weather::new(),
            pressure: Pressure::default(),
            breath: Breath::new(),
            pulse_rng: Random(0x9104116e),
            last: [usize::MAX; COUNT],
            pulse: 0,
            drip: SR,
            wind: SR * 4,
            volume: 0.,
            goal: 0.,
            env: 0,
            stage: None,
            back: false,
            yaw: 0.,
            walker: 0,
            room: Room::new(),
        }
    }
    fn place(&self) -> usize {
        self.stage.unwrap_or(if self.env == 0 { 0 } else { 2 }) as usize
    }
    fn stop_cry(&mut self) {
        self.cry = None;
        self.previous = None;
        self.fade = 0;
        self.duck = 0.;
    }
    fn mute(&mut self) {
        self.volume = 0.;
        self.goal = 0.;
        self.voices.clear();
        self.stop_cry();
        self.room.reset();
        self.last.fill(usize::MAX);
        self.pulse = self.time;
        self.pressure.focus = 0.;
        self.pressure.focus_until = self.time;
        self.breath = Breath::new();
    }
    fn launch(&mut self, i: usize, step: f32, pan: f32, gain: f32, room: f32, delay: usize) {
        if self.voices.len() >= VOICES {
            if i == Fx::Tap as usize || i >= PULSE {
                return;
            }
            self.voices.remove(0);
        }
        self.voices
            .push(Voice::new(i, step, pan, gain, room, delay))
    }
    fn fx(&mut self, f: Fx) {
        use Fx::*;
        let idx = f as usize;
        let min_gap = match f {
            Tap => 0.029,
            Draw | Page => 0.077,
            Foot => 0.43,
            Bell => 0.40,
            _ => 0.051,
        };
        if self.last[idx] != usize::MAX
            && self.time.saturating_sub(self.last[idx]) < frames(min_gap)
        {
            return;
        }
        self.last[idx] = self.time;
        let stage = self.place();
        let close = self.env == 2;
        let anger = self.pressure.anger;
        let hidden = self.pressure.hidden;
        let chase = f == Foot && close && !hidden && anger >= 4;
        let sound = if chase {
            PURSUIT
        } else if f == Walk && hidden {
            CREEP
        } else {
            idx
        };
        let (pan, gain, wet, wait) = match f {
            Tap => (0., 0.95, 0.04, 0.),
            Page | Draw => (
                -0.11,
                1.,
                0.16,
                if f == Draw && self.last[Bell as usize] == self.time {
                    0.175
                } else {
                    0.
                },
            ),
            Seal => (0.043, 1., 0.20, 0.),
            Foot => {
                let delay = if self.last[Seal as usize] == self.time {
                    0.205
                } else {
                    0.
                };
                if close {
                    (-0.19, 1.02, 0.40, delay)
                } else {
                    (-0.37, 0.73, 0.72, delay)
                }
            }
            Walk if hidden => (0.05, 0.85, 0.14, 0.),
            Walk => (0.075, 0.84, 0.44, 0.),
            Bell => (0.20, 0.89, 0.55, 0.),
            Pass => (0.25, 0.97, 0.62, 0.021),
            Fail => (0., 0.94, 0.52, 0.),
            Knock if anger >= 5 => (-0.06, 1.13, 0.42, 0.),
            Knock if anger >= 2 => (-0.08, 1.05, 0.38, 0.),
            Knock => (-0.08, 1., 0.34, 0.),
            Glitch => (0.45, 0.93, 0.61, 0.),
            Flame => (0.22, 0.99, 0.49, 0.),
            Die => (0.10, 0.93, 0.21, 0.),
            Clang => (-0.13, 0.93, 0.58, 0.),
            Latch => (0.28, 0.90, 0.54, 0.),
            Hit | Defend => (-0.04, 1., 0.26, 0.),
            Rescue | Pour => (0.23, 1., 0.42, 0.),
            Whisper => (-0.36, 0.76, 0.55, 0.175),
        };
        let pitch = match f {
            Bell | Pass | Fail => 1.,
            Knock if anger >= 5 => 0.826,
            Knock if anger >= 2 => 0.935,
            Foot => {
                if close {
                    0.976
                } else {
                    0.918
                }
            }
            _ => 1. + 0.048 * self.rng.next(),
        };
        // Give the soft paper transients and each dice bounce a clear window
        // in the ambience. Keep their actual playback gain independent.
        let clear = match f {
            Draw | Page => 0.36,
            Die => 0.42,
            Seal | Bell => 0.23,
            Tap => 0.07,
            _ => 0.,
        };
        if clear > 0. {
            self.pressure.focus_until = self
                .pressure
                .focus_until
                .max(self.time + frames(wait + clear));
        }
        self.launch(
            sound,
            pitch,
            pan,
            gain,
            wet * (if stage == 0 { 0.75 } else { 1. }),
            frames(wait),
        );
    }
    pub fn accept(&mut self, evt: Event) {
        match evt {
            Event::Mix(level, env) => {
                self.env = env;
                if level == 0 {
                    self.mute();
                    if env == 0 {
                        self.pressure = Pressure::default();
                    }
                } else {
                    self.goal = amp(level)
                }
            }
            Event::Facing(back) => self.back = back,
            Event::Escort => {
                if self.goal > 0.0 {
                    if self
                        .voices
                        .iter()
                        .any(|v| v.idx >= ECHO_WALK && (v.delay > 0 || v.p < frames(0.31) as f32))
                    {
                        return;
                    }
                    let lake = self.last[Fx::Rescue as usize];
                    let delay =
                        if lake != usize::MAX && self.time.saturating_sub(lake) < frames(0.08) {
                            0.774
                        } else {
                            0.386
                        };
                    let n = self.walker;
                    self.walker = (n + 1) % 3;
                    self.launch(
                        ECHO_WALK + n,
                        [0.972, 0.957, 0.991][n],
                        [-0.49, -0.61, -0.39][n],
                        0.91,
                        0.56,
                        frames(delay),
                    );
                }
            }
            Event::Pressure {
                stress,
                anger,
                hidden,
            } => {
                if (2..=4).contains(&self.place()) {
                    self.pressure.stress = stress.min(5);
                    self.pressure.anger = anger.min(6);
                    self.pressure.hidden = hidden;
                }
            }
            Event::Stage(s) => {
                let old = self.place();
                let s = s.min(5);
                self.stage = Some(s);
                if !(2..=4).contains(&s) {
                    self.back = false;
                    self.yaw = 0.;
                    self.pressure = Pressure::default();
                    self.breath = Breath::new();
                    self.pulse = self.time;
                }
                if old == s as usize {
                    return;
                }
                if s == 0 || s == 1 || s == 5 {
                    self.stop_cry();
                    self.room.reset();
                    self.voices.clear();
                }
                if s == 3 && self.pulse <= self.time {
                    self.pulse = self.time + frames(0.060);
                }
                if old < 2 && s == 2 {
                    self.drip = self.time + frames(0.61);
                    self.wind = self.time + frames(4.5)
                }
            }
            Event::Sfx(f) => {
                if self.goal > 0. {
                    self.fx(f)
                }
            }
            Event::Cry(i, vol) => {
                if vol == 0 {
                    self.stop_cry();
                    self.room.reset();
                    return;
                }
                if self.goal <= 0. || i > 2 {
                    return;
                }
                // Never stack screams. During an early follow-up drive the previous voice out
                // over 55 ms, then admit the new onset instead of summing two full levels.
                if let Some(active) = &self.cry {
                    if active.kind == i as usize && active.pos < frames(0.45) {
                        return;
                    }
                    if i == 0 && active.kind > 0 {
                        return;
                    }
                }
                self.previous = self.cry.take();
                self.fade = if self.previous.is_some() { FADE } else { 0 };
                let delay = if i == 2 { frames(0.079) } else { self.fade };
                self.cry = Some(CryVoice::new(i as usize, amp(vol), delay));
            }
            Event::Done => self.mute(),
        }
    }

    fn background(&mut self, s: usize) {
        let inside = (2..=4).contains(&s);
        if self.time >= self.pulse
            && inside
            && (self.env >= 2 || s == 3 || self.pressure.tension > 0.04 || self.pressure.hidden)
        {
            let p = &self.pressure;
            let bpm = 53.
                + 56. * p.tension
                + 9. * p.threat
                + 5. * p.cover
                + if s == 3 { 12. } else { 0. };
            let pitch = 0.92 + 0.14 * p.tension + 0.039 * self.pulse_rng.next();
            let gain = 0.31
                + 0.43 * p.tension
                + 0.19 * p.cover
                + 0.08 * p.threat
                + if s == 3 {
                    0.32
                } else if self.env >= 2 {
                    0.15
                } else {
                    0.
                };
            self.launch(PULSE, pitch, 0., gain.min(1.05), 0.055, 0);
            self.pulse = self.time + frames(60. / bpm * (1. + self.pulse_rng.next() * 0.033));
        }
        if self.time >= self.drip {
            if inside || s == 1 {
                let pitch = 0.82 + self.rng.unit() * 0.49;
                let pan = 0.26 + self.rng.next() * 0.27;
                self.launch(DRIP, pitch, pan, if inside { 0.92 } else { 0.46 }, 0.67, 0)
            }
            self.drip = self.time + frames(1.6 + self.rng.unit() * 3.6);
        }
        if self.time >= self.wind {
            let pitch = 0.77 + self.rng.unit() * 0.44;
            self.launch(
                if s == 0 || s == 5 { THUNDER } else { RATTLE },
                pitch,
                -0.45,
                if s == 3 { 0.44 } else { 0.90 },
                0.65,
                0,
            );
            self.wind = self.time + frames(5.3 + self.rng.unit() * 7.4);
        }
    }
    pub fn render(&mut self, out: &mut [i16]) {
        if self.goal == 0. {
            out.fill(0);
            return;
        }
        if out.len() % 2 != 0 {
            if let Some(s) = out.last_mut() {
                *s = 0;
            }
        }
        let stage = self.place();
        for lr in out.chunks_exact_mut(2) {
            self.volume += (self.goal - self.volume) * 0.004;
            self.pressure.step(self.time);
            self.background(stage);
            let (amb_l, amb_r) = self.weather.step(stage, self.time, &self.pressure);
            let (mut source, mut send, mut control) = (0., 0., 0.);
            if let Some(v) = &mut self.previous {
                let b = &self.samples[CRY + v.kind];
                let a = v.next(b) * (self.fade as f32 / FADE as f32);
                source += a;
                send += a * 0.34;
                self.fade = self.fade.saturating_sub(1);
                if self.fade == 0 || v.pos >= b.len() {
                    self.previous = None;
                }
            }
            if let Some(c) = &mut self.cry {
                let b = &self.samples[CRY + c.kind];
                let a = c.next(b);
                source += a;
                send += a * [0.40, 0.26, 0.66][c.kind];
                if c.delay == 0 {
                    control = c.to
                        * (c.pos as f32 / 1400.).min(1.)
                        * ((b.len().saturating_sub(c.pos)) as f32 / 4100.).min(1.);
                }
                if c.pos >= b.len() {
                    self.cry = None;
                }
            }
            self.duck += (control - self.duck) * if control > self.duck { 0.004 } else { 0.00028 };
            let bed = (1. - self.duck * 0.53) * (1. - self.pressure.focus * 0.30);
            let body = (1. - self.pressure.focus * 0.67) * (1. - self.duck * 0.73);
            let breath = self.breath.step(&self.pressure) * body;
            let (mut l, mut r, mut sl, mut sr) =
                (amb_l * bed + source, amb_r * bed + source, send, send);
            let (mut fixed_l, mut fixed_r) = (breath, breath);
            for v in &mut self.voices {
                let a = v.next(&self.samples[v.idx]);
                let a = if v.idx == PULSE {
                    a * body
                } else if (DRIP..=THUNDER).contains(&v.idx) {
                    a * bed
                } else if matches!(
                    ALL.get(v.idx),
                    Some(Fx::Flame | Fx::Knock | Fx::Page | Fx::Draw | Fx::Die)
                ) {
                    a * (1. - self.duck * 0.21)
                } else {
                    a * (1. - self.duck * 0.48)
                };
                if v.idx == CREEP
                    || v.idx == PULSE
                    || matches!(
                        ALL.get(v.idx),
                        Some(
                            Fx::Tap
                                | Fx::Page
                                | Fx::Walk
                                | Fx::Draw
                                | Fx::Pour
                                | Fx::Die
                                | Fx::Flame
                                | Fx::Seal
                                | Fx::Defend
                        )
                    )
                {
                    fixed_l += a * v.left;
                    fixed_r += a * v.right;
                } else {
                    l += a * v.left;
                    r += a * v.right;
                }
                sl += a * v.left * v.send;
                sr += a * v.right * v.send;
            }
            let (wet_l, wet_r) = self.room.step(sl, sr);
            // Mirror the room with the same ~125 ms inertia as the first-person camera.
            let target = if self.back { 1. } else { 0. };
            let err: f32 = target - self.yaw;
            self.yaw = if err.abs() < 0.002 {
                target
            } else {
                self.yaw + err * 0.00018139
            };
            l += wet_l;
            r += wet_r;
            let turn = (r - l) * self.yaw;
            let output = |v: f32| {
                let z = v.abs();
                let limited = if z <= 0.49 {
                    v
                } else {
                    v.signum() * (0.49 + 0.23 * (z - 0.49) / (z - 0.26))
                };
                (limited * self.volume * 32766.) as i16
            };
            lr[0] = output(l + turn + fixed_l);
            lr[1] = output(r - turn + fixed_r);
            self.time = self.time.wrapping_add(1);
        }
        self.voices.retain(|v| !v.done(&self.samples[v.idx]));
    }
}
// Five 512-frame buffers keep output latency under one short card animation.
unsafe fn stream(rx: mpsc::Receiver<Event>) {
    let mut dev: HWAVEOUT = ptr::null_mut();
    let fmt = WAVEFORMATEX {
        wFormatTag: 1,
        nChannels: 2,
        nSamplesPerSec: SR as u32,
        nAvgBytesPerSec: (SR * 4) as u32,
        nBlockAlign: 4,
        wBitsPerSample: 16,
        cbSize: 0,
    };
    let mut mix = Mixer::new();
    if waveOutOpen(&mut dev, WAVE_MAPPER, &fmt, 0, 0, 0) != 0 {
        return;
    }
    const N: usize = 5;
    const LEN: usize = 512;
    let sz = mem::size_of::<WAVEHDR>() as u32;
    let mut bufs = vec![[0i16; LEN * 2]; N];
    let mut heads: Vec<WAVEHDR> = (0..N).map(|_| mem::zeroed()).collect();
    let mut ct = 0;
    for i in 0..N {
        let h = &mut heads[i];
        h.lpData = bufs[i].as_mut_ptr().cast();
        h.dwBufferLength = (LEN * 4) as u32;
        if waveOutPrepareHeader(dev, h, sz) != 0 {
            break;
        }
        ct += 1;
    }
    let mut pos = 0usize;
    if ct == N {
        'main: loop {
            let next = if mix.goal == 0. {
                match rx.recv() {
                    Ok(msg) => Some(msg),
                    Err(_) => break,
                }
            } else {
                match rx.try_recv() {
                    Ok(msg) => Some(msg),
                    Err(mpsc::TryRecvError::Disconnected) => break,
                    Err(mpsc::TryRecvError::Empty) => None,
                }
            };
            for msg in next.into_iter().chain(rx.try_iter()) {
                if matches!(msg, Event::Done) {
                    break 'main;
                }
                let mute = matches!(msg, Event::Mix(0, _)) && mix.goal != 0.;
                mix.accept(msg);
                if mute {
                    waveOutReset(dev);
                    pos = 0;
                }
            }
            if mix.goal == 0. {
                continue;
            }
            let i = pos % N;
            let h = heads.as_mut_ptr().add(i);
            if pos >= N && ptr::read_volatile(ptr::addr_of!((*h).dwFlags)) & 1 == 0 {
                thread::sleep(Duration::from_millis(3));
                continue;
            }
            mix.render(&mut bufs[i]);
            if waveOutWrite(dev, h, sz) != 0 {
                break;
            }
            pos = pos.wrapping_add(1);
        }
    }
    waveOutReset(dev);
    for h in heads.iter_mut().take(ct) {
        waveOutUnprepareHeader(dev, h, sz);
    }
    waveOutClose(dev);
}

#[cfg(test)]
mod tests {
    use super::*;
    fn checksum(m: &mut Mixer, n: usize) -> Vec<i16> {
        let mut b = vec![-1i16; n * 2];
        for block in b.chunks_mut(1024) {
            m.render(block)
        }
        b
    }
    fn peak(buf: &[i16]) -> i32 {
        buf.iter()
            .map(|x| i32::from(*x).abs())
            .max()
            .unwrap_or_default()
    }
    #[test]
    fn escort_falls_half_a_beat_late_and_stops_with_mute() {
        let mut dry = Mixer::new();
        let mut wet = Mixer::new();
        for m in [&mut dry, &mut wet] {
            m.accept(Event::Mix(72, 2));
            m.accept(Event::Stage(2));
            m.accept(Event::Sfx(Fx::Walk));
        }
        wet.accept(Event::Escort);
        assert_eq!(
            checksum(&mut wet, frames(0.380)),
            checksum(&mut dry, frames(0.380))
        );
        let a = checksum(&mut wet, frames(0.535));
        let b = checksum(&mut dry, frames(0.535));
        assert!(
            a.iter()
                .zip(&b)
                .map(|(a, b)| (i32::from(*a) - i32::from(*b)).abs())
                .max()
                .unwrap()
                > 600
        );
        wet.accept(Event::Escort);
        wet.accept(Event::Escort);
        assert_eq!(
            wet.voices
                .iter()
                .filter(|v| v.idx >= ECHO_WALK && v.delay > 0)
                .count(),
            1
        );
        wet.accept(Event::Mix(0, 2));
        wet.accept(Event::Escort);
        assert!(!wet.voices.iter().any(|v| v.idx >= ECHO_WALK));
        assert_eq!(peak(&checksum(&mut wet, SR)), 0);
    }
    #[test]
    fn wet_steps_have_separate_shoes_and_wait_for_the_splash() {
        let mut m = Mixer::new();
        m.accept(Event::Mix(55, 2));
        m.accept(Event::Stage(2));
        m.accept(Event::Sfx(Fx::Rescue));
        m.accept(Event::Escort);
        assert_eq!(
            m.voices.iter().find(|v| v.idx == ECHO_WALK).unwrap().delay,
            frames(0.774)
        );
        for n in 0..3 {
            let v = &m.samples[ECHO_WALK + n];
            let energy = |start, end| {
                v[frames(start)..frames(end)]
                    .iter()
                    .map(|x| x * x)
                    .sum::<f32>()
            };
            assert!(energy(0., 0.18) > 20. * energy(0.28, 0.42));
            assert!(energy(0.42, 0.61) > 20. * energy(0.28, 0.42));
            if n > 0 {
                assert_ne!(v, &m.samples[ECHO_WALK]);
            }
            checksum(&mut m, 2 * SR);
            m.accept(Event::Sfx(Fx::Walk));
            m.accept(Event::Escort);
            let one = m
                .voices
                .iter()
                .find(|v| v.idx >= ECHO_WALK && v.delay > 0)
                .unwrap();
            assert_eq!(one.idx, ECHO_WALK + (n + 1) % 3);
            assert_eq!(one.delay, frames(0.386));
        }
    }
    #[test]
    fn check_levels() {
        let mut m = Mixer::new();
        m.accept(Event::Mix(60, 1));
        for fx in ALL {
            let b = &m.samples[fx as usize];
            let pk = b.iter().copied().map(f32::abs).fold(0., f32::max);
            assert!(pk > 0.10 && pk < 0.80);
            m.accept(Event::Sfx(fx));
            let out = checksum(&mut m, SR * 3 / 4);
            assert!(peak(&out) > 1300 && peak(&out) < 14500, "{:?}", fx);
            assert!(out.chunks_exact(2).any(|v| v[0] != v[1]));
        }
    }
    #[test]
    fn pressure_recovery_and_cover() {
        let mut m = Mixer::new();
        m.accept(Event::Mix(55, 2));
        m.accept(Event::Stage(2));
        m.accept(Event::Sfx(Fx::Walk));
        let exposed_step = m.voices.last().unwrap();
        let loud = exposed_step.left * peak_sample(&m.samples[exposed_step.idx]);
        m.accept(Event::Pressure {
            stress: 5,
            anger: 6,
            hidden: true,
        });
        let _ = checksum(&mut m, SR * 2);
        m.accept(Event::Sfx(Fx::Walk));
        let gentle_step = m.voices.last().unwrap();
        assert_eq!(gentle_step.idx, CREEP);
        let gentle = gentle_step.left * peak_sample(&m.samples[gentle_step.idx]);
        assert!(gentle > 0. && gentle < loud * 0.4);
        m.accept(Event::Sfx(Fx::Foot));
        assert_eq!(m.voices.last().unwrap().idx, Fx::Foot as usize);
        assert!(m.pressure.tension > 0.99 && m.pressure.cover > 0.99);
        assert!(m.breath.phase > 0.);
        assert!(m.pulse - m.time < frames(0.55));
        for _ in 0..50 {
            m.accept(Event::Pressure {
                stress: 2,
                anger: 4,
                hidden: false,
            });
        }
        assert!(m.cry.is_none() && m.previous.is_none());
        let _ = checksum(&mut m, SR / 2);
        assert!((0.61..0.84).contains(&m.pressure.tension));
        m.accept(Event::Sfx(Fx::Foot));
        assert_eq!(m.voices.last().unwrap().idx, PURSUIT);
        let _ = checksum(&mut m, 3 * SR);
        assert!((0.39..0.43).contains(&m.pressure.tension));
        m.accept(Event::Stage(5));
        m.accept(Event::Pressure {
            stress: 5,
            anger: 6,
            hidden: true,
        });
        let _ = checksum(&mut m, SR / 2);
        assert_eq!(m.pressure.tension, 0.);
        assert_eq!(m.breath.phase, 0.);
        assert_eq!(m.pressure.anger, 0);
        assert!(!m.pressure.hidden && m.voices.is_empty());
        fn peak_sample(sample: &[f32]) -> f32 {
            sample.iter().copied().map(f32::abs).fold(0., f32::max)
        }
    }
    #[test]
    fn pressure_leaves_room_for_cards_and_dice() {
        let mut m = Mixer::new();
        m.accept(Event::Mix(55, 2));
        m.accept(Event::Stage(3));
        m.accept(Event::Pressure {
            stress: 5,
            anger: 6,
            hidden: true,
        });
        let _ = checksum(&mut m, SR * 2);
        for f in [Fx::Page, Fx::Draw, Fx::Die] {
            m.accept(Event::Sfx(f));
            let _ = checksum(&mut m, SR / 30);
            assert!(m.pressure.focus > 0.99);
            let _ = checksum(&mut m, SR);
            assert!(m.pressure.focus < 0.01);
        }
        m.accept(Event::Mix(0, 2));
        let out = checksum(&mut m, SR);
        assert_eq!(peak(&out), 0);
        m.accept(Event::Mix(55, 2));
        assert!(m.pressure.hidden);
        m.accept(Event::Mix(0, 0));
        assert!(!m.pressure.hidden && m.pressure.tension == 0.);
    }
    #[test]
    fn wet_room_tracks_camera() {
        let mut f = Mixer::new();
        let mut b = Mixer::new();
        for m in [&mut f, &mut b] {
            m.accept(Event::Mix(55, 1));
            m.accept(Event::Stage(2));
        }
        b.accept(Event::Facing(true));
        let _ = checksum(&mut b, SR / 9);
        assert!(b.yaw > 0.3 && b.yaw < 0.9);
        let _ = checksum(&mut b, SR - SR / 9);
        let _ = checksum(&mut f, SR);
        assert_eq!(b.yaw, 1.);
        let x = checksum(&mut f, SR / 3);
        let y = checksum(&mut b, SR / 3);
        let mut n = 0;
        for (a, r) in x.chunks_exact(2).zip(y.chunks_exact(2)) {
            n += usize::from(a[0] != a[1]);
            assert!((i32::from(a[0]) - i32::from(r[1])).abs() <= 1);
            assert!((i32::from(a[1]) - i32::from(r[0])).abs() <= 1);
        }
        assert!(n > 12000);
        b.accept(Event::Facing(false));
        let _ = checksum(&mut b, SR);
        assert_eq!(b.yaw, 0.);
    }
    #[test]
    fn mute_and_retrigger() {
        let mut m = Mixer::new();
        m.accept(Event::Mix(100, 2));
        m.accept(Event::Stage(3));
        m.accept(Event::Cry(0, 78));
        let _ = checksum(&mut m, SR / 6);
        let pos = m.cry.as_ref().unwrap().pos;
        m.accept(Event::Cry(0, 78));
        assert_eq!(m.cry.as_ref().unwrap().pos, pos);
        m.accept(Event::Cry(1, 78));
        assert!(m.previous.is_some());
        let b = checksum(&mut m, SR / 3);
        assert!(m.previous.is_none() && peak(&b) > 4000);
        m.accept(Event::Cry(2, 100));
        m.accept(Event::Cry(0, 100));
        assert_eq!(m.cry.as_ref().unwrap().kind, 2);
        for f in ALL {
            m.accept(Event::Sfx(f));
            m.accept(Event::Sfx(f));
        }
        assert!(m.voices.len() <= VOICES);
        let hot = checksum(&mut m, SR);
        assert!(peak(&hot) < 23600);
        m.accept(Event::Cry(1, 0));
        assert!(m.cry.is_none() && m.previous.is_none());
        m.accept(Event::Mix(0, 2));
        m.accept(Event::Cry(2, 100));
        m.accept(Event::Sfx(Fx::Bell));
        assert_eq!(peak(&checksum(&mut m, SR)), 0);
        assert!(m.voices.is_empty() && m.cry.is_none());
        m.accept(Event::Mix(65, 0));
        m.accept(Event::Stage(0));
        let resume = checksum(&mut m, SR / 5);
        assert!(peak(&resume) < 2800);
    }
}
