//! Write the Windows icon group and VERSIONINFO without an extra resource compiler.
//! All offsets inside version blocks and resource headers are DWORD-aligned.
fn word(buf: &mut Vec<u8>, n: u16) {
    buf.extend(n.to_le_bytes());
}
fn dword(buf: &mut Vec<u8>, n: u32) {
    buf.extend(n.to_le_bytes());
}
fn pad(buf: &mut Vec<u8>) {
    while buf.len() % 4 != 0 {
        buf.push(0);
    }
}
fn wide(s: &str) -> Vec<u8> {
    s.encode_utf16()
        .chain([0])
        .flat_map(u16::to_le_bytes)
        .collect()
}

fn resource(out: &mut Vec<u8>, kind: u16, id: u16, data: &[u8]) {
    dword(out, data.len().try_into().unwrap());
    dword(out, 32);
    for value in [0xffff, kind, 0xffff, id] {
        word(out, value);
    }
    dword(out, 0);
    word(out, if kind == 0 { 0 } else { 0x1030 });
    word(out, if kind == 0 { 0 } else { 0x0804 });
    dword(out, 0);
    dword(out, 0);
    out.extend(data);
    pad(out);
}

fn block(name: &str, data: &[u8], text: bool, children: Vec<Vec<u8>>) -> Vec<u8> {
    let mut b = vec![0, 0];
    let count = if text { data.len() / 2 } else { data.len() };
    word(&mut b, count.try_into().unwrap());
    word(&mut b, text as u16);
    b.extend(wide(name));
    pad(&mut b);
    b.extend(data);
    for child in children {
        pad(&mut b);
        b.extend(child);
    }
    let len: u16 = b.len().try_into().unwrap();
    b[..2].copy_from_slice(&len.to_le_bytes());
    b
}

fn version() -> Vec<u8> {
    let ver = env!("CARGO_PKG_VERSION");
    let major: u16 = env!("CARGO_PKG_VERSION_MAJOR").parse().unwrap();
    let minor: u16 = env!("CARGO_PKG_VERSION_MINOR").parse().unwrap();
    let patch: u16 = env!("CARGO_PKG_VERSION_PATCH").parse().unwrap();
    let hi = (major as u32) << 16 | minor as u32;
    let lo = (patch as u32) << 16;
    let fixed: Vec<u8> = [
        0xFEEF04BD, 0x10000, hi, lo, hi, lo, 0x3f, 0, 0x40004, 1, 0, 0, 0,
    ]
    .into_iter()
    .flat_map(u32::to_le_bytes)
    .collect();
    let info = [
        ("FileDescription", "理工恐怖故事 · 请把手拿开"),
        ("ProductName", "HLG · 请把手拿开"),
        ("FileVersion", ver),
        ("ProductVersion", ver),
        ("OriginalFilename", "HLG.exe"),
        ("InternalName", "HLG"),
    ]
    .into_iter()
    .map(|(key, v)| block(key, &wide(v), true, vec![]))
    .collect();
    let strings = block(
        "StringFileInfo",
        &[],
        true,
        vec![block("080404B0", &[], true, info)],
    );
    let vars = block(
        "VarFileInfo",
        &[],
        true,
        vec![block("Translation", &[4, 8, 0xb0, 4], false, vec![])],
    );
    block("VS_VERSION_INFO", &fixed, false, vec![strings, vars])
}

pub fn build(ico: &[u8]) -> Vec<u8> {
    assert_eq!(&ico[..4], &[0, 0, 1, 0]);
    let count = u16::from_le_bytes([ico[4], ico[5]]);
    assert!(count > 0);
    let mut group = ico[..6].to_vec();
    let mut res = Vec::new();
    resource(&mut res, 0, 0, &[]);
    for (i, entry) in ico[6..6 + 16 * usize::from(count)]
        .chunks_exact(16)
        .enumerate()
    {
        let size = u32::from_le_bytes(entry[8..12].try_into().unwrap()) as usize;
        let start = u32::from_le_bytes(entry[12..16].try_into().unwrap()) as usize;
        let id = (i + 1) as u16;
        group.extend(&entry[..12]);
        word(&mut group, id);
        resource(&mut res, 3, id, &ico[start..start + size]);
    }
    resource(&mut res, 14, 1, &group);
    resource(&mut res, 16, 1, &version());
    res
}
