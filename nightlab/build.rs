use std::{env, fs, path::PathBuf};
#[cfg(feature = "external-art")]
#[path = "src/checksum.rs"]
mod checksum;
#[path = "tools/resources.rs"]
mod resources;
fn main() {
    let base = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap()).join("assets");
    let out = PathBuf::from(env::var("OUT_DIR").unwrap());
    let mut arms = String::new();
    #[cfg(feature = "external-art")]
    let mut art = Vec::new();
    let mut files = fs::read_dir(&base)
        .unwrap()
        .filter_map(Result::ok)
        .map(|f| f.path())
        .collect::<Vec<_>>();
    files.sort();
    for f in files {
        if !f.is_file() {
            continue;
        }
        let name = f.file_name().unwrap().to_str().unwrap();
        let mime = match f.extension().and_then(|v| v.to_str()).unwrap_or("") {
            "js" => "text/javascript",
            "css" => "text/css",
            "png" => "image/png",
            "html" => "text/html; charset=utf-8",
            "webp" => "image/webp",
            "ico" => "image/x-icon",
            "ttf" => "font/ttf",
            "woff2" => "font/woff2",
            "txt" => "text/plain; charset=utf-8",
            _ => "application/octet-stream",
        };
        #[cfg(feature = "external-art")]
        if mime == "image/png" {
            let data = fs::read(&f).unwrap();
            let idx = art.len();
            art.push((format!("art/{name}"), data.len(), checksum::crc32(&data)));
            arms += &format!("\"/{name}\"=>Some((\"image/png\",crate::art::get({idx}))),\n");
            continue;
        }
        arms += &format!(
            "\"/{}\"=>Some((\"{}\",include_bytes!({:?}) as &'static [u8])),\n",
            name, mime, f
        );
    }
    #[cfg(feature = "external-art")]
    fs::write(
        out.join("art_list.rs"),
        format!("pub const FILES: &[(&str, usize, u32)] = &{art:?};"),
    )
    .unwrap();
    fs::write(out.join("assets.rs"),format!("pub fn resource(path:&str)->Option<(&'static str,&'static[u8])>{{match path{{{} _=>None}}}}",arms)).unwrap();
    println!("cargo:rerun-if-changed=assets");
    println!("cargo:rerun-if-changed=src/checksum.rs");
    println!("cargo:rerun-if-changed=build.rs");
    println!("cargo:rerun-if-changed=tools/resources.rs");
    println!("cargo:rerun-if-changed=tools/hlg.ico");
    if env::var("CARGO_CFG_TARGET_ENV").as_deref() == Ok("msvc") {
        let file = out.join("hlg.res");
        fs::write(&file, resources::build(include_bytes!("tools/hlg.ico"))).unwrap();
        println!("cargo:rustc-link-arg-bin=HLG={}", file.display());
        println!("cargo:rustc-link-arg-bin=HLG=/DEBUG:NONE");
    }
}
