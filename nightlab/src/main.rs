#![cfg_attr(not(feature = "qa"), windows_subsystem = "windows")]
#[cfg(feature = "external-art")]
mod art;
mod checksum;
mod corridor;
mod engine;
mod game;
mod sound;
mod textstore;
use engine::Engine;
use std::time::{Duration, Instant};
use tao::platform::windows::{IconExtWindows, WindowBuilderExtWindows, WindowExtWindows};
fn frontmost(win: &tao::window::Window) -> bool {
    use winapi::um::winuser::{GetAncestor, GetForegroundWindow, IsIconic, GA_ROOT};
    let hwnd = win.hwnd() as winapi::shared::windef::HWND;
    unsafe {
        let f = GetForegroundWindow();
        !f.is_null() && IsIconic(hwnd) == 0 && (hwnd == f || GetAncestor(f, GA_ROOT) == hwnd)
    }
}
use serde_json::Value;
use std::{borrow::Cow, path::PathBuf};
use tao::{
    dpi::LogicalSize,
    event::{Event, WindowEvent},
    event_loop::{ControlFlow, EventLoopBuilder},
    window::{Fullscreen, WindowBuilder},
};
use wry::{
    http::{header::CONTENT_TYPE, Response},
    WebContext, WebViewBuilder, WebViewBuilderExtWindows,
};
include!(concat!(env!("OUT_DIR"), "/assets.rs"));
#[derive(Debug)]
enum Incoming {
    Call(String),
}
fn root() -> PathBuf {
    std::env::var_os("LOCALAPPDATA")
        .or_else(|| std::env::var_os("TEMP"))
        .map(PathBuf::from)
        .unwrap_or_else(std::env::temp_dir)
        .join("HLG-NightLab-25D")
}
#[cfg(feature = "qa")]
fn stdio() {
    use std::io::{self, BufRead, Write};
    let mut en = Engine::new(None);
    en.seed = std::env::var("HLG_SEED")
        .ok()
        .and_then(|s| s.parse().ok())
        .unwrap_or(555);
    for line in io::stdin().lock().lines().map_while(Result::ok) {
        let q: Value = serde_json::from_str(&line).unwrap();
        let s = if q["cmd"] == "texts" {
            let r = std::env::var_os("HLG_CHECK_ROOT")
                .map(PathBuf::from)
                .unwrap_or_else(|| {
                    std::env::temp_dir().join(format!("HLG-check-{}", std::process::id()))
                });
            textstore::handle(&r, &q)
        } else {
            en.handle(&q)
        };
        en.effects.clear();
        println!("{}", s);
        let _ = io::stdout().flush();
    }
}
fn start() -> Result<(), Box<dyn std::error::Error>> {
    #[cfg(feature = "external-art")]
    art::prepare()?;
    let verify = std::env::args().any(|a| a == "--verify-lab");
    let base = root();
    let root = if verify {
        base.join(format!("verify-{}", std::process::id()))
    } else {
        base.clone()
    };
    let mut game = Engine::new(Some(root.join("class.json")));
    if verify {
        game.seed = 10481412852891370592;
    }
    let mut startup: winapi::um::processthreadsapi::STARTUPINFOW = unsafe { std::mem::zeroed() };
    unsafe { winapi::um::processthreadsapi::GetStartupInfoW(&mut startup) };
    let hidden = verify || startup.dwFlags & 1 == 1 && startup.wShowWindow == 0;
    let events = EventLoopBuilder::<Incoming>::with_user_event().build();
    let proxy = events.create_proxy();
    let mon = events
        .primary_monitor()
        .or_else(|| events.available_monitors().next());
    let (sw, sh) = mon
        .map(|m| {
            let s = m.size().to_logical::<f64>(m.scale_factor());
            (s.width, s.height)
        })
        .unwrap_or((1440., 900.));
    let width = (sw * 0.93).min((sh - 93.) * 16. / 9.).clamp(850., 1600.);
    let ico = tao::window::Icon::from_resource(1, None).ok();
    let win = WindowBuilder::new()
        .with_window_icon(ico.clone())
        .with_taskbar_icon(ico)
        .with_title("理工恐怖故事  ·  请把手拿开")
        .with_inner_size(LogicalSize::new(width, width * 9. / 16.))
        .with_min_inner_size(LogicalSize::new(850., 488.))
        .with_visible(!hidden)
        .build(&events)?;
    let mut ctx = WebContext::new(Some(root.join("runtime")));
    let view = WebViewBuilder::new_with_web_context(&mut ctx)
        .with_initialization_script(if verify {
            include_str!("../tools/verify-native.js")
        } else {
            ""
        })
        .with_custom_protocol("school".into(), move |_, request| {
            let path = match request.uri().path() {
                "/" | "" => "/index.html",
                other => other,
            };
            let (status, mime, data) = if let Some((m, b)) = resource(path) {
                (200, m, b)
            } else {
                (404, "text/plain", &b"missing"[..])
            };
            Response::builder()
                .status(status)
                .header(CONTENT_TYPE, mime)
                .header("Cache-Control", "no-store")
                .body(Cow::Borrowed(data))
                .unwrap()
        })
        .with_ipc_handler(move |req| {
            if req.body().len() <= 8 * 1024 * 1024 {
                let _ = proxy.send_event(Incoming::Call(req.body().clone()));
            }
        })
        .with_background_color((4, 11, 14, 255))
        .with_browser_accelerator_keys(false)
        .with_default_context_menus(false)
        .with_devtools(false)
        .with_navigation_handler(|url| {
            url.starts_with("http://school.localhost/")
                || url.starts_with("school://localhost/")
                || url == "about:blank"
        })
        .with_url("school://localhost/index.html")
        .build(&win)?;
    let audio = if hidden {
        None
    } else {
        Some(sound::Sound::start())
    };
    let mut focused = hidden || frontmost(&win);
    let mut next_check = Instant::now();
    let mut edit_active = false;
    let mut exit_request: Option<Instant> = None;
    let mut paused = false;
    let _ = std::fs::create_dir_all(&root);
    events.run(move |event, _, flow| {
        let now = Instant::now();
        if !hidden
            && (now >= next_check
                || matches!(
                    event,
                    Event::WindowEvent {
                        event: WindowEvent::Focused(_),
                        ..
                    }
                ))
        {
            next_check = now + Duration::from_millis(150);
            let on = frontmost(&win);
            if on != focused {
                focused = on;
                if let Some(s) = &audio {
                    s.event(sound::Event::Mix(
                        if focused && !paused { game.data.vol } else { 0 },
                        game.room(),
                    ))
                }
                let _ = view.evaluate_script(if focused {
                    "window.hlgFocus?.(true)"
                } else {
                    "window.hlgFocus?.(false)"
                });
            }
        }
        *flow = if hidden {
            ControlFlow::Wait
        } else {
            ControlFlow::WaitUntil(next_check)
        };
        match event {
            Event::WindowEvent {
                event: WindowEvent::CloseRequested,
                ..
            } => {
                if edit_active
                    && !exit_request.is_some_and(|ts| ts.elapsed() > Duration::from_secs(4))
                {
                    exit_request = Some(Instant::now());
                    if view.evaluate_script("window.hlgAskExit?.()").is_err() {
                        *flow = ControlFlow::Exit;
                    }
                } else {
                    *flow = ControlFlow::Exit;
                }
            }
            Event::UserEvent(Incoming::Call(line)) => {
                let Ok(q) = serde_json::from_str::<Value>(&line) else {
                    return;
                };
                let cmd = q["cmd"].as_str().unwrap_or("");
                match cmd {
                    "verified" if verify => {
                        let _ = std::fs::write(
                            base.join(format!("selftest-{}.json", std::process::id())),
                            serde_json::to_vec_pretty(&q["p"]).unwrap(),
                        );
                        *flow = ControlFlow::Exit;
                        return;
                    }
                    "exit" => {
                        *flow = ControlFlow::Exit;
                        return;
                    }
                    "full" => {
                        if !hidden {
                            if win.fullscreen().is_some() {
                                win.set_fullscreen(None)
                            } else {
                                win.set_fullscreen(Some(Fullscreen::Borderless(
                                    win.current_monitor(),
                                )))
                            }
                        }
                        return;
                    }
                    "pause" => {
                        paused = q["p"].as_bool().unwrap_or(false);
                        if let Some(s) = &audio {
                            s.event(sound::Event::Mix(
                                if focused && !paused { game.data.vol } else { 0 },
                                game.room(),
                            ))
                        }
                        return;
                    }
                    "editing" => {
                        edit_active = q["p"].as_bool().unwrap_or(false);
                        exit_request = None;
                        return;
                    }
                    "exit-seen" => {
                        exit_request = None;
                        return;
                    }
                    "facing" => {
                        if let Some(s) = &audio {
                            s.event(sound::Event::Facing(q["p"].as_bool().unwrap_or(false)));
                        }
                        return;
                    }
                    "texts" => {
                        let res = textstore::handle(&root, &q);
                        let packed = serde_json::to_string(&res.to_string()).unwrap();
                        let _ = view
                            .evaluate_script(&format!("window.hlgTexts(JSON.parse({}))", packed));
                        return;
                    }
                    "tap" => {
                        if let Some(s) = &audio {
                            s.event(sound::Event::Sfx(game::Fx::Tap));
                        }
                        return;
                    }
                    "flag" => {
                        if q["p"].is_string() {
                            let _ = std::fs::write(
                                root.join("renderer-status.txt"),
                                q["p"].as_str().unwrap(),
                            );
                        }
                        return;
                    }
                    _ => {}
                }
                if cmd == "init" && !focused {
                    let _ = view.evaluate_script("window.hlgFocus?.(false)");
                }
                let state = game.handle(&q);
                if let Some(s) = &audio {
                    if cmd == "retry" {
                        s.event(sound::Event::Mix(0, 0));
                    }
                    s.event(sound::Event::Mix(
                        if focused && !paused { game.data.vol } else { 0 },
                        game.room(),
                    ));
                    s.event(sound::Event::Stage(game.stage()));
                    if let Some(g) = game
                        .data
                        .run
                        .as_ref()
                        .and_then(|r| r.g.as_ref())
                        .filter(|_| game.screen == "lab")
                    {
                        s.event(sound::Event::Pressure {
                            stress: g.watch.stress,
                            anger: g.watch.anger,
                            hidden: g.watch.hidden,
                        });
                    } else {
                        s.event(sound::Event::Pressure {
                            stress: 0,
                            anger: 0,
                            hidden: false,
                        });
                    }
                    if cmd == "cry" && game.data.scream == 0 {
                        s.event(sound::Event::Cry(0, 0));
                    }
                    if let Some(id) = state["cry"].as_u64() {
                        if game.data.scream > 0 {
                            s.event(sound::Event::Cry(id as u8, game.data.scream.min(100)));
                        }
                    }
                    for f in game.effects.drain(..) {
                        s.event(sound::Event::Sfx(f))
                    }
                    if state["escort"].as_bool().unwrap_or(false) {
                        s.event(sound::Event::Escort)
                    }
                } else {
                    game.effects.clear()
                }
                let _ = view.evaluate_script(&format!("window.hlgReceive({})", state));
            }
            _ => {}
        }
    })
}
fn main() {
    #[cfg(feature = "qa")]
    if std::env::args().any(|a| a == "--stdio") {
        stdio();
        return;
    }
    if let Err(e) = start() {
        let msg = if e
            .downcast_ref::<std::io::Error>()
            .is_some_and(|error| error.kind() == std::io::ErrorKind::InvalidData)
        {
            e.to_string()
        } else {
            format!(
                "无法启动游戏。请确认已安装 Microsoft Edge WebView2 Runtime。\n{}",
                e
            )
        };
        let _ = std::fs::create_dir_all(root());
        let _ = std::fs::write(root().join("startup.txt"), &msg);
        if std::env::args().any(|a| a == "--verify-lab") {
            return;
        }
        let s: Vec<u16> = msg.encode_utf16().chain([0]).collect();
        unsafe {
            winapi::um::winuser::MessageBoxW(
                std::ptr::null_mut(),
                s.as_ptr(),
                std::ptr::null(),
                0x10,
            );
        }
    }
}
