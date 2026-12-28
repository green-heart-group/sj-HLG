//! The package is a read-only source of text. Publishing streams the allowlisted files
//! and, for external-art, the prevalidated images already in memory.
use super::{atomic_replace, bytes, check, read, Check, Entries, MAX_BYTES};
use serde_json::{json, Value};
use std::{
    fs::File,
    io::{self, Read, Seek, SeekFrom, Write},
    path::Path,
};

const CATALOG: &str = "HLG.texts.json";
const GUIDE: &[u8] = include_bytes!("../tools/怎么玩.txt");
const NOTICES: &[u8] = include_bytes!("../THIRD-PARTY-NOTICES.txt");

pub(super) fn attach(response: &mut Value, exe: Option<&Path>) {
    let package = exe
        .and_then(Path::parent)
        .ok_or_else(|| "无法定位游戏所在目录。".to_owned())
        .and_then(|dir| read(&dir.join(CATALOG)));
    response["package"] = match package {
        Ok(Some((_, entries))) => json!(entries),
        Ok(None) => json!({}),
        Err(reason) => {
            let prior = response["warning"].as_str().unwrap_or_default();
            response["warning"] = json!(format!("{prior}已跳过随包文字 {CATALOG}。{reason}"));
            json!({})
        }
    };
}

pub(super) fn publish(dest: &Path, exe: &Path, entries: &Entries) -> Check<()> {
    let name = dest
        .file_name()
        .and_then(|s| s.to_str())
        .ok_or("文件名无效。")?;
    if !name.to_ascii_lowercase().ends_with(".zip") || name.contains(':') {
        return Err("请将分享包另存为 .zip 文件。".into());
    }
    check(entries)?;
    let catalog = bytes(entries.clone())?;
    if catalog.len() as u64 > MAX_BYTES {
        return Err("描述文件不能超过 8 MiB。".into());
    }
    let mut source = File::open(exe).map_err(|_| "无法读取正在运行的游戏程序。")?;
    atomic_replace(dest, |out| archive(out, &mut source, &catalog))
        .map_err(|_| "创建分享包失败。请检查目标目录、文件占用和剩余空间。".into())
}

// ZIP method 0 (stored), IEEE CRC-32. Backpatch local headers before committing
// the temporary file. Windows Explorer can then read sizes without descriptors.
use crate::checksum::CRC;
fn zip32(n: u64) -> io::Result<u32> {
    // 0xffffffff is the reserved ZIP64 escape value.
    if n >= u32::MAX as u64 {
        return Err(io::ErrorKind::InvalidData.into());
    }
    Ok(n as u32)
}
fn archive<W: Write + Seek>(out: &mut W, exe: &mut dyn Read, mut catalog: &[u8]) -> io::Result<()> {
    let (mut guide, mut notices) = (GUIDE, NOTICES);
    let files: [(&str, &mut dyn Read); 4] = [
        ("HLG.exe", exe),
        (CATALOG, &mut catalog),
        ("怎么玩.txt", &mut guide),
        ("THIRD-PARTY-NOTICES.txt", &mut notices),
    ];
    #[cfg(feature = "external-art")]
    let mut art: Vec<_> = crate::art::for_export().collect();
    #[cfg(feature = "external-art")]
    let files = files.into_iter().chain(
        art.iter_mut()
            .map(|(name, data)| (*name, data as &mut dyn Read)),
    );
    #[cfg(feature = "external-art")]
    let count = 4 + crate::art::FILES.len() as u16;
    #[cfg(not(feature = "external-art"))]
    let count = files.len() as u16;
    let mut directory = Vec::<u8>::new();
    let mut buf = vec![0u8; 128 * 1024];
    for (name, src) in files {
        let offset = zip32(out.stream_position()?)?;
        // Identical fields in the local header and central directory.
        // ZIP 2.0, UTF-8 names, STORE, midnight on 1980-01-01 (stable DOS epoch).
        let mut fields = Vec::with_capacity(26);
        for v in [20u16, 0x0800, 0, 0, 0x0021] {
            fields.extend(v.to_le_bytes());
        }
        fields.extend([0u8; 12]); // CRC and the two sizes
        fields.extend((name.len() as u16).to_le_bytes());
        fields.extend(0u16.to_le_bytes());
        out.write_all(b"PK\x03\x04")?;
        out.write_all(&fields)?;
        out.write_all(name.as_bytes())?;
        let mut crc = u32::MAX;
        let mut size = 0u64;
        loop {
            let n = match src.read(&mut buf) {
                Ok(0) => break,
                Ok(n) => n,
                Err(e) if e.kind() == io::ErrorKind::Interrupted => continue,
                Err(e) => return Err(e),
            };
            size += n as u64;
            zip32(offset as u64 + 30 + name.len() as u64 + size)?;
            for &byte in &buf[..n] {
                crc = CRC[(crc as u8 ^ byte) as usize] ^ (crc >> 8);
            }
            out.write_all(&buf[..n])?;
        }
        let end = out.stream_position()?;
        fields[10..14].copy_from_slice(&(!crc).to_le_bytes());
        fields[14..18].copy_from_slice(&zip32(size)?.to_le_bytes());
        fields[18..22].copy_from_slice(&zip32(size)?.to_le_bytes());
        out.seek(SeekFrom::Start(offset as u64 + 14))?;
        out.write_all(&fields[10..22])?;
        out.seek(SeekFrom::Start(end))?;

        directory.extend(b"PK\x01\x02");
        directory.extend(20u16.to_le_bytes());
        directory.extend(fields);
        directory.extend([0u8; 10]); // no comment, disk number or attributes
        directory.extend(offset.to_le_bytes());
        directory.extend(name.as_bytes());
    }
    let start = out.stream_position()?;
    zip32(start + directory.len() as u64 + 22)?;
    out.write_all(&directory)?;
    out.write_all(b"PK\x05\x06\0\0\0\0")?;
    out.write_all(&count.to_le_bytes())?;
    out.write_all(&count.to_le_bytes())?;
    out.write_all(&zip32(directory.len() as u64)?.to_le_bytes())?;
    out.write_all(&zip32(start)?.to_le_bytes())?;
    out.write_all(&0u16.to_le_bytes())
}
