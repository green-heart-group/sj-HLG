//! Player-authored descriptions. Plain data, independent of the run save.
//! Only the standard Windows dialogs choose paths. IPC never supplies a path.
#[path = "portable.rs"]
mod portable;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{
    collections::BTreeMap,
    fs::{self, File, OpenOptions},
    io::{self, Read, Write},
    path::{Path, PathBuf},
    sync::atomic::{AtomicU64, Ordering},
};

const LIMIT: usize = 4096;
const MAX_BYTES: u64 = 8 * 1024 * 1024;
const LIVE: &str = "descriptions.json";
const BAK: &str = "descriptions.json.bak";
type Entries = BTreeMap<String, String>;
type Check<T> = Result<T, String>;

#[derive(Serialize, Deserialize)]
struct Document {
    #[serde(default)]
    name: String,
    #[serde(default = "version")]
    version: u32,
    #[serde(deserialize_with = "read_entries")]
    entries: Entries,
}
fn version() -> u32 {
    1
}

// Deserialize a map directly so an accidental duplicate cannot silently erase a key.
fn read_entries<'de, D: serde::Deserializer<'de>>(d: D) -> Result<Entries, D::Error> {
    use serde::de::{Error, MapAccess, Visitor};
    struct Reader;
    impl<'de> Visitor<'de> for Reader {
        type Value = Entries;
        fn expecting(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
            f.write_str("a JSON object with distinct string keys and string values")
        }
        fn visit_map<M: MapAccess<'de>>(self, mut map: M) -> Result<Entries, M::Error> {
            let mut out = Entries::new();
            while let Some((key, value)) = map.next_entry::<String, String>()? {
                if out.insert(key, value).is_some() {
                    return Err(M::Error::custom("duplicate description key"));
                }
            }
            Ok(out)
        }
    }
    d.deserialize_map(Reader)
}
#[derive(Deserialize)]
#[serde(transparent)]
struct Flat(#[serde(deserialize_with = "read_entries")] Entries);

fn check(entries: &Entries) -> Check<()> {
    if entries.len() > LIMIT {
        return Err(format!("最多可保存 {LIMIT} 条描述。"));
    }
    for (k, v) in entries {
        if !(1..=120).contains(&k.len())
            || !k.bytes().all(|b| {
                b.is_ascii_lowercase() || b.is_ascii_digit() || matches!(b, b'.' | b'_' | b'-')
            })
        {
            return Err(
                "条目标识须为 1 到 120 位，只能含小写英文字母、数字、点、下划线和短横线。".into(),
            );
        }
        if v.chars().count() > 240 {
            return Err(format!("「{k}」的描述超过 240 个字符。"));
        }
    }
    Ok(())
}
fn parse(data: &[u8]) -> Check<Entries> {
    let data = data.strip_prefix(b"\xef\xbb\xbf").unwrap_or(data);
    let text = std::str::from_utf8(data).map_err(|_| "文件须以 UTF-8 编码保存。")?;
    if !text.trim_start().starts_with('{') {
        return Err("描述文件最外层须为 JSON 对象。".into());
    }
    let result = match serde_json::from_str::<Document>(text) {
        Ok(doc) => {
            if doc.version != version() {
                return Err("文件版本不受支持，请使用 version 为 1 的描述文件。".into());
            }
            doc.entries
        }
        Err(e) => match serde_json::from_str::<Flat>(text) {
            Ok(Flat(flat))
                if !["entries", "version", "name"]
                    .iter()
                    .any(|s| flat.contains_key(*s)) =>
            {
                flat
            }
            _ => {
                return Err(format!(
                    "请检查 JSON 第 {} 行。描述必须是文本，同一标识不能重复。",
                    e.line().max(1)
                ))
            }
        },
    };
    check(&result)?;
    Ok(result)
}
fn requested(q: &Value) -> Check<Entries> {
    let v = q.get("entries").ok_or("未收到描述清单。")?;
    let entries =
        serde_json::from_value(v.clone()).map_err(|_| "描述清单须为标识和文本组成的对象。")?;
    check(&entries)?;
    Ok(entries)
}
fn bytes(entries: Entries) -> Check<Vec<u8>> {
    let mut b = serde_json::to_vec_pretty(&Document {
        name: "HLG".into(),
        version: version(),
        entries,
    })
    .map_err(|_| "无法生成描述文件。")?;
    b.push(b'\n');
    Ok(b)
}
fn read(path: &Path) -> Check<Option<(Vec<u8>, Entries)>> {
    let file = match File::open(path) {
        Ok(f) => f,
        Err(e) if e.kind() == io::ErrorKind::NotFound => return Ok(None),
        Err(_) => return Err("无法读取描述文件，请检查文件权限。".into()),
    };
    let mut data = Vec::new();
    file.take(MAX_BYTES + 1)
        .read_to_end(&mut data)
        .map_err(|_| "读取描述文件时出错。")?;
    if data.len() as u64 > MAX_BYTES {
        return Err("描述文件不能超过 8 MiB。".into());
    }
    let entries = parse(&data)?;
    Ok(Some((data, entries)))
}

fn atomic_write(path: &Path, data: &[u8]) -> io::Result<()> {
    atomic_replace(path, |f| f.write_all(data))
}
fn atomic_replace(path: &Path, write: impl FnOnce(&mut File) -> io::Result<()>) -> io::Result<()> {
    static SERIAL: AtomicU64 = AtomicU64::new(1);
    let parent = path.parent().ok_or(io::ErrorKind::InvalidInput)?;
    let (mut f, stage) = loop {
        let name = format!(
            ".hlg-desc-{}-{}.tmp",
            std::process::id(),
            SERIAL.fetch_add(1, Ordering::Relaxed)
        );
        let stage = parent.join(name);
        match OpenOptions::new().write(true).create_new(true).open(&stage) {
            Ok(file) => break (file, stage),
            Err(e) if e.kind() == io::ErrorKind::AlreadyExists => continue,
            Err(e) => return Err(e),
        }
    };
    let r = write(&mut f).and_then(|_| f.sync_all());
    drop(f);
    let r = r.and_then(|_| fs::rename(&stage, path));
    if r.is_err() {
        let _ = fs::remove_file(&stage);
    }
    r
}

fn save(root: &Path, entries: &Entries) -> Check<()> {
    let path = root.join(LIVE);
    let data = bytes(entries.clone())?;
    fs::create_dir_all(root).map_err(|_| "无法创建描述目录。")?;
    if let Some((old, prev)) =
        read(&path).map_err(|_| format!("原件未改动。请先修复或移走 {LIVE}，再保存。"))?
    {
        if prev == *entries {
            return Ok(());
        }
        atomic_write(&root.join(BAK), &old).map_err(|_| "上次描述备份失败，未覆盖原文件。")?;
    }
    atomic_write(&path, &data).map_err(|_| "保存失败，请检查磁盘空间或文件占用。".into())
}
fn export(root: &Path, path: &Path, entries: &Entries) -> Check<()> {
    let file = path
        .file_name()
        .and_then(|s| s.to_str())
        .ok_or("文件名无效。")?;
    if !file.to_ascii_lowercase().ends_with(".json") || file.contains(':') {
        return Err("请另存为 .json 文件。".into());
    }
    // Also protect the live descriptions, backup and run save from a mistaken 'Save as'.
    let id = |p: &Path| {
        fs::canonicalize(p)
            .unwrap_or_else(|_| p.to_path_buf())
            .to_string_lossy()
            .to_lowercase()
    };
    let dest = id(path);
    if [LIVE, BAK, "class.json"]
        .iter()
        .any(|s| dest == id(&root.join(s)))
    {
        return Err("请另选文件名，不能覆盖当前存档、描述或备份。".into());
    }
    atomic_write(path, &bytes(entries.clone())?)
        .map_err(|_| "导出失败，请确认目标目录可写。".into())
}

enum Choice {
    Import,
    Export,
    Publish,
}
#[cfg(windows)]
fn choose(root: &Path, purpose: Choice) -> Check<Option<PathBuf>> {
    use std::{
        ffi::{c_void, OsString},
        mem,
        os::windows::ffi::{OsStrExt, OsStringExt},
    };
    // OPENFILENAMEW, including the Vista+ tail. The two string buffers live throughout the call.
    #[repr(C)]
    struct Dialog {
        size: u32,
        owner: *mut c_void,
        instance: *mut c_void,
        filter: *const u16,
        custom: *mut u16,
        max_custom: u32,
        filter_index: u32,
        file: *mut u16,
        max_file: u32,
        file_title: *mut u16,
        max_title: u32,
        initial: *const u16,
        caption: *const u16,
        flags: u32,
        offset: u16,
        extension: u16,
        default_ext: *const u16,
        param: isize,
        hook: *mut c_void,
        template: *const u16,
        reserved: *mut c_void,
        reserved2: u32,
        flags_ex: u32,
    }
    #[cfg(target_pointer_width = "64")]
    const _: () = assert!(mem::size_of::<Dialog>() == 152);
    #[link(name = "comdlg32")]
    extern "system" {
        fn GetOpenFileNameW(q: *mut Dialog) -> i32;
        fn GetSaveFileNameW(q: *mut Dialog) -> i32;
        fn CommDlgExtendedError() -> u32;
    }
    #[link(name = "user32")]
    extern "system" {
        fn GetActiveWindow() -> *mut c_void;
        fn IsWindowVisible(w: *mut c_void) -> i32;
    }
    if cfg!(test) {
        return Ok(None);
    }
    let owner = unsafe { GetActiveWindow() };
    if owner.is_null() || unsafe { IsWindowVisible(owner) } == 0 {
        return Ok(None);
    }
    let wide = |s: &str| s.encode_utf16().chain([0]).collect::<Vec<u16>>();
    let (filter, title, ext, name) = match purpose {
        Choice::Import => (
            "HLG 描述 (*.json;*.json.bak)\0*.json;*.json.bak\0",
            "导入描述以预览",
            "json",
            None,
        ),
        Choice::Export => (
            "JSON (*.json)\0*.json\0",
            "另存完整描述",
            "json",
            Some("HLG-物品描述.json"),
        ),
        Choice::Publish => (
            "HLG 分享包 (*.zip)\0*.zip\0",
            "另存游戏分享包",
            "zip",
            Some("HLG-分享版.zip"),
        ),
    };
    let export = name.is_some();
    let (filter, title, ext) = (wide(filter), wide(title), wide(ext));
    let initial = root
        .as_os_str()
        .encode_wide()
        .chain([0])
        .collect::<Vec<_>>();
    let mut buf = vec![0u16; 32768];
    if let Some(name) = name {
        let name = wide(name);
        buf[..name.len()].copy_from_slice(&name);
    }
    let mut ofn: Dialog = unsafe { mem::zeroed() };
    ofn.size = mem::size_of::<Dialog>() as u32;
    ofn.owner = owner;
    ofn.caption = title.as_ptr();
    ofn.filter = filter.as_ptr();
    ofn.filter_index = 1;
    ofn.default_ext = ext.as_ptr();
    ofn.file = buf.as_mut_ptr();
    ofn.max_file = buf.len() as u32;
    if !export && root.is_dir() {
        ofn.initial = initial.as_ptr();
    }
    // Explorer, resizable, don't change process CWD, omit recent-items list.
    ofn.flags = 0x80000
        | 0x800000
        | 0x2000000
        | 0x8
        | 0x4
        | 0x800
        | if export { 0x2 | 0x8000 } else { 0x1000 };
    let status = unsafe {
        if export {
            GetSaveFileNameW(&mut ofn)
        } else {
            GetOpenFileNameW(&mut ofn)
        }
    };
    if status == 0 {
        return if unsafe { CommDlgExtendedError() } == 0 {
            Ok(None)
        } else {
            Err("无法打开文件选择窗口。".into())
        };
    }
    let end = buf.iter().position(|p| *p == 0).ok_or("路径过长。")?;
    Ok(Some(OsString::from_wide(&buf[..end]).into()))
}
#[cfg(not(windows))]
fn choose(_root: &Path, _purpose: Choice) -> Check<Option<PathBuf>> {
    Ok(None)
}

pub fn handle(root: &Path, q: &Value) -> Value {
    let op = q["p"].as_str().unwrap_or("");
    let mut path = root.join(LIVE);
    let run = (|| -> Check<Option<Entries>> {
        match op {
            "load" => Ok(Some(read(&path)?.map(|(_, e)| e).unwrap_or_default())),
            "save" => {
                let entries = requested(q)?;
                if let Some(old) = q.get("expected") {
                    let prior: Entries = serde_json::from_value(old.clone())
                        .map_err(|_| "请重新打开编辑台读取描述。")?;
                    if let Ok(Some((_, now))) = read(&path) {
                        if now != prior {
                            return Err("另一处改了描述。请先导出草稿，重开编辑台再导入。".into());
                        }
                    }
                }
                save(root, &entries)?;
                Ok(Some(entries))
            }
            "import" => {
                let Some(selected) = choose(root, Choice::Import)? else {
                    return Ok(None);
                };
                path = selected;
                let (_, e) = read(&path)?.ok_or("导入文件已不存在。")?;
                Ok(Some(e))
            }
            "export" | "publish" => {
                let e = requested(q)?;
                let choice = if op == "publish" {
                    Choice::Publish
                } else {
                    Choice::Export
                };
                // Only the isolated, noninteractive diagnostic uses a fixed destination.
                let dest = if op == "publish" && std::env::args().any(|arg| arg == "--verify-lab") {
                    Some(root.join("分享检验.zip"))
                } else {
                    choose(root, choice)?
                };
                let Some(selected) = dest else {
                    return Ok(None);
                };
                path = selected;
                if op == "publish" {
                    let exe = std::env::current_exe().map_err(|_| "无法定位当前游戏程序。")?;
                    portable::publish(&path, &exe, &e)?;
                } else {
                    export(root, &path, &e)?;
                }
                Ok(Some(e))
            }
            _ => Err("未识别的描述操作。".into()),
        }
    })();
    let mut response = match run {
        Ok(Some(entries)) => {
            json!({"op":op,"ok":true,"entries":entries,"path":path.to_string_lossy()})
        }
        Ok(None) => json!({"op":op,"ok":false,"cancel":true}),
        Err(error) if op == "load" => {
            // A validated backup keeps the editor usable. Never rewrite either
            // file on startup, or on a later save while the damaged copy remains.
            let backup = root.join(BAK);
            if let Ok(Some((_, entries))) = read(&backup) {
                json!({
                    "op":op, "ok":true, "recovered":true, "entries":entries,
                    "path":backup.to_string_lossy(), "originalPath":path.to_string_lossy(),
                    "warning":format!("已读取备份。请先修复或移走 {LIVE}，再保存。"),
                    "reason":error
                })
            } else {
                json!({"op":op,"ok":false,"error":error,"path":path.to_string_lossy()})
            }
        }
        Err(error) => json!({"op":op,"ok":false,"error":error,"path":path.to_string_lossy()}),
    };
    if op == "load" {
        portable::attach(&mut response, std::env::current_exe().as_deref().ok());
    }
    response
}

#[cfg(test)]
mod tests {
    use super::*;
    struct Temp(PathBuf);
    impl Temp {
        fn new() -> Self {
            static NEXT: AtomicU64 = AtomicU64::new(0);
            let n = NEXT.fetch_add(1, Ordering::Relaxed);
            let p = std::env::temp_dir().join(format!("hlg-test-{}-{n}", std::process::id()));
            fs::create_dir(&p).unwrap();
            Self(p)
        }
        fn send(&self, q: Value) -> Value {
            handle(&self.0, &q)
        }
    }
    impl Drop for Temp {
        fn drop(&mut self) {
            for name in [
                LIVE,
                BAK,
                "class.json",
                "物品描述.json",
                "HLG.exe",
                "HLG.texts.json",
                "HLG-分享版.zip",
            ] {
                let _ = fs::remove_file(self.0.join(name));
            }
            let _ = fs::remove_dir(self.0.join(BAK));
            let _ = fs::remove_dir(&self.0);
        }
    }
    #[test]
    fn sidecar_and_local_overrides_are_independent() {
        let local = Temp::new();
        let folder = Temp::new();
        let exe = folder.0.join("HLG.exe");
        let catalog = folder.0.join("HLG.texts.json");
        let original = br#"{"gear":"saved"}"#;
        fs::write(local.0.join(LIVE), original).unwrap();
        let load = || {
            let mut result = local.send(json!({"p":"load"}));
            portable::attach(&mut result, Some(&exe));
            result
        };
        assert_eq!(load()["package"], json!({}));
        let authored = json!({"gear":"随包内容🧪","draft":"还未保存\n的草稿"});
        fs::write(
            &catalog,
            json!({"version":1,"entries":authored}).to_string(),
        )
        .unwrap();
        let response = load();
        assert_eq!(response["package"], authored);
        assert_eq!(response["entries"], json!({"gear":"saved"}));
        for bad in [
            b"broken".to_vec(),
            br#"{"a":"1","a":"2"}"#.to_vec(),
            br#"{"version":2,"entries":{}}"#.to_vec(),
            br#"{"A":"1"}"#.to_vec(),
            vec![0xff],
            json!({"a":"🧪".repeat(241)}).to_string().into_bytes(),
            vec![b' '; MAX_BYTES as usize + 1],
        ] {
            fs::write(&catalog, &bad).unwrap();
            let response = load();
            assert_eq!(response["ok"], true);
            assert_eq!(response["package"], json!({}));
            assert_eq!(response["entries"], json!({"gear":"saved"}));
            assert!(response["warning"]
                .as_str()
                .unwrap()
                .contains("HLG.texts.json"));
            assert_eq!(fs::read(&catalog).unwrap(), bad);
            assert_eq!(fs::read(local.0.join(LIVE)).unwrap(), original);
            assert!(!local.0.join(BAK).exists());
        }
        fs::write(&catalog, b"?").unwrap();
        fs::rename(local.0.join(LIVE), local.0.join(BAK)).unwrap();
        fs::write(local.0.join(LIVE), b"damaged").unwrap();
        let recovered = load();
        assert_eq!(recovered["recovered"], true);
        let warning = recovered["warning"].as_str().unwrap();
        assert!(warning.contains("备份") && warning.contains("HLG.texts.json"));
    }
    #[test]
    fn publish_is_deterministic_and_excludes_saves() {
        let tmp = Temp::new();
        let exe = tmp.0.join("HLG.exe");
        let zip = tmp.0.join("HLG-分享版.zip");
        let local = br#"{"hidden":"private-progress"}"#;
        for name in [LIVE, BAK, "class.json", "HLG.texts.json"] {
            fs::write(tmp.0.join(name), local).unwrap();
        }
        let draft: Entries = (0..96)
            .map(|i| (format!("gear.{i}"), format!("改稿 {i}。🧪\n玻璃瓶。")))
            .collect();
        fs::write(&exe, b"123456789").unwrap();
        portable::publish(&zip, &exe, &draft).unwrap();
        let archive = fs::read(&zip).unwrap();
        assert_eq!(&archive[..4], b"PK\x03\x04");
        assert_eq!(
            u32::from_le_bytes(archive[14..18].try_into().unwrap()),
            0xcbf43926
        );
        let mut offset = 0;
        let names = [
            "HLG.exe",
            "HLG.texts.json",
            "怎么玩.txt",
            "THIRD-PARTY-NOTICES.txt",
        ];
        #[cfg(feature = "external-art")]
        let names = names
            .into_iter()
            .chain(crate::art::FILES.iter().map(|f| f.0));
        for expected in names {
            let h = &archive[offset..];
            assert_eq!(&h[..4], b"PK\x03\x04");
            assert_eq!(&h[6..10], &[0, 8, 0, 0]); // UTF-8, stored
            let size = u32::from_le_bytes(h[18..22].try_into().unwrap()) as usize;
            let namesize = u16::from_le_bytes(h[26..28].try_into().unwrap()) as usize;
            let start = 30 + namesize;
            assert_eq!(&h[30..start], expected.as_bytes());
            let body = &h[start..start + size];
            assert!(!body.is_empty());
            if expected == "HLG.texts.json" {
                assert_eq!(parse(body).unwrap(), draft);
            }
            offset += start + size;
        }
        assert_eq!(&archive[offset..offset + 4], b"PK\x01\x02");
        assert_eq!(
            &archive[archive.len() - 22..archive.len() - 18],
            b"PK\x05\x06"
        );
        assert!(!archive.windows(local.len()).any(|w| w == local));
        portable::publish(&zip, &exe, &draft).unwrap();
        assert_eq!(fs::read(&zip).unwrap(), archive);
        for name in [LIVE, BAK, "class.json", "HLG.texts.json"] {
            assert!(portable::publish(&tmp.0.join(name), &exe, &draft).is_err());
            assert_eq!(fs::read(tmp.0.join(name)).unwrap(), local);
        }
        let before = fs::read_dir(&tmp.0).unwrap().count();
        let interrupted = atomic_replace(&zip, |file| {
            file.write_all(b"partial")?;
            Err(io::ErrorKind::WriteZero.into())
        });
        assert!(interrupted.is_err());
        assert_eq!(fs::read(&zip).unwrap(), archive);
        assert_eq!(fs::read_dir(&tmp.0).unwrap().count(), before);
    }
    #[test]
    fn round_trip_unicode_and_large_catalog() {
        let t = Temp::new();
        let first = t.send(json!({"p":"load"}));
        assert_eq!(first["entries"], json!({}));
        assert_eq!(first["ok"], true);
        assert!(!t.0.join(LIVE).exists());
        let mut entries: Entries = (0..512)
            .map(|i| (format!("gear.a_{i}-0"), "🧪".repeat(240)))
            .collect();
        entries.insert(
            "a".repeat(120),
            " \t\n\u{60}\"</script> \\ 温度\r\n ".into(),
        );
        entries.insert("empty".into(), String::new());
        entries.insert("__proto__".into(), "普通文本".into());
        let saved = t.send(json!({"p":"save","entries":entries}));
        assert_eq!(saved["ok"], true);
        assert_eq!(saved["entries"], json!(entries));
        assert_eq!(t.send(json!({"p":"load"}))["entries"], saved["entries"]);
        let file = fs::read_to_string(t.0.join(LIVE)).unwrap();
        let d: Value = serde_json::from_str(&file).unwrap();
        assert_eq!(d["name"], "HLG");
        assert_eq!(d["version"], 1);
        assert!(file.contains("温度"));
        assert!(!t.0.join(BAK).exists());
    }
    #[test]
    fn accepts_bom_and_flat_map_but_not_ambiguous_input() {
        let flat = br#"{"gear.rod":"rod"}"#;
        let mut data = b"\xef\xbb\xbf".to_vec();
        data.extend_from_slice(br#"{"entries":{"gear.rod":"rod"}}"#);
        assert_eq!(parse(&data).unwrap(), parse(flat).unwrap());
        for invalid in [
            r#"{"entries":{"a":true}}"#,
            r#"{"entries":{"a":"x","a":"y"}}"#,
            r#"{"entries":{},"entries":{}}"#,
            r#"{"a":"x","a":"y"}"#,
            r#"{"version":2,"entries":{}}"#,
            r#"{"entries":[]}"#,
            r#"{"version":"1"}"#,
            r#"{"entries":"missing"}"#,
            r#"{"name":"HLG"}"#,
            r#"["HLG",1,{}]"#,
            r#"null"#,
            r#"{"a":"x"} trailing"#,
            r#"{invalid"#,
        ] {
            assert!(parse(invalid.as_bytes()).is_err(), "{invalid}");
        }
        assert!(parse(b"\xff").is_err());
    }
    #[test]
    fn invalid_request_keeps_last_two_revisions() {
        let t = Temp::new();
        let a = json!({"p":"save","entries":{"a":"old"}});
        let b = json!({"p":"save","entries":{"a":"new"}});
        assert_eq!(t.send(a)["ok"], true);
        let prev = fs::read(t.0.join(LIVE)).unwrap();
        assert_eq!(t.send(b.clone())["ok"], true);
        let current = fs::read(t.0.join(LIVE)).unwrap();
        assert_ne!(current, prev);
        assert_eq!(t.send(b)["ok"], true);
        for invalid in [
            json!({"p":"save"}),
            json!({"p":"save","entries":[]}),
            json!({"p":"save","entries":{"a":42}}),
            json!({"p":"save","entries":{"a":"汉".repeat(241)}}),
            json!({"p":"unknown"}),
        ] {
            assert_eq!(t.send(invalid)["ok"], false);
        }
        for key in [
            "".to_owned(),
            "Upper".into(),
            "中文".into(),
            "x/y".into(),
            "x y".into(),
            "x".repeat(121),
        ] {
            assert_eq!(
                t.send(json!({"p":"save","entries":{(key):"x"}}))["ok"],
                false
            );
        }
        let excess: Entries = (0..=LIMIT)
            .map(|i| (i.to_string(), String::new()))
            .collect();
        assert!(check(&excess).is_err());
        assert_eq!(fs::read(t.0.join(LIVE)).unwrap(), current);
        assert_eq!(fs::read(t.0.join(BAK)).unwrap(), prev);
    }
    #[test]
    fn recover_valid_backup_in_memory_only() {
        let t = Temp::new();
        let live = t.0.join(LIVE);
        let backup = t.0.join(BAK);
        let previous = br#"{"version":1,"entries":{"a":"old"}}"#;
        fs::write(&live, b"invalid original").unwrap();
        fs::write(&backup, b"invalid backup").unwrap();
        assert_eq!(t.send(json!({"p":"load"}))["ok"], false);
        fs::write(&backup, previous).unwrap();
        let loaded = t.send(json!({"p":"load"}));
        assert_eq!(loaded["ok"], true);
        assert_eq!(loaded["recovered"], true);
        assert_eq!(loaded["entries"]["a"], "old");
        assert_eq!(loaded["path"], backup.to_string_lossy().as_ref());
        assert_eq!(loaded["originalPath"], live.to_string_lossy().as_ref());
        let save = json!({"p":"save","entries":{"a":"repaired"}});
        assert_eq!(t.send(save.clone())["ok"], false);
        assert_eq!(fs::read(&live).unwrap(), b"invalid original");
        assert_eq!(fs::read(&backup).unwrap(), previous);
        fs::rename(&live, t.0.join("物品描述.json")).unwrap();
        assert_eq!(t.send(save)["ok"], true);
        assert_eq!(t.send(json!({"p":"load"}))["entries"]["a"], "repaired");
        assert_eq!(fs::read(&backup).unwrap(), previous);
    }
    #[test]
    fn corrupt_or_unbackable_file_is_preserved() {
        let t = Temp::new();
        let live = t.0.join(LIVE);
        fs::write(&live, b"broken").unwrap();
        let q = json!({"p":"save","entries":{"new":"data"}});
        assert_eq!(t.send(json!({"p":"load"}))["ok"], false);
        assert_eq!(t.send(q.clone())["ok"], false);
        assert_eq!(fs::read(&live).unwrap(), b"broken");
        fs::write(&live, b"{}").unwrap();
        fs::create_dir(t.0.join(BAK)).unwrap();
        assert_eq!(t.send(q)["ok"], false);
        assert_eq!(fs::read(&live).unwrap(), b"{}");
        assert_eq!(fs::read_dir(&t.0).unwrap().count(), 2);
    }
    #[test]
    fn import_preview_export_and_cancel_leave_progress_untouched() {
        let t = Temp::new();
        let original = br#"{"gear":"game"}"#;
        for name in [LIVE, "class.json"] {
            fs::write(t.0.join(name), original).unwrap();
        }
        let entries = Entries::from([("gear.rod".into(), "玻璃棒".into())]);
        let dest = t.0.join("物品描述.json");
        for name in [LIVE, BAK, "class.json", "CLASS.JSON", "other.txt"] {
            assert!(export(&t.0, &t.0.join(name), &entries).is_err());
        }
        export(&t.0, &dest, &entries).unwrap();
        assert_eq!(read(&dest).unwrap().unwrap().1, entries);
        for op in ["import", "export", "publish"] {
            let res = t.send(json!({"p":op,"entries":entries}));
            assert_eq!(res, json!({"op":op,"ok":false,"cancel":true}));
        }
        for name in [LIVE, "class.json"] {
            assert_eq!(fs::read(t.0.join(name)).unwrap(), original);
        }
        assert!(!t.0.join(BAK).exists());
    }
}
