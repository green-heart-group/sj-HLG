//! In the Windows download built with external-art, only the PNGs live next to
//! HLG.exe. Names are generated at build time. Never serve a path from a URL
//! or enumerate the player's folder when exporting an edited game.
use std::{io, path::Path, sync::OnceLock};

include!(concat!(env!("OUT_DIR"), "/art_list.rs"));

static ART: OnceLock<Vec<Vec<u8>>> = OnceLock::new();

fn read(root: &Path) -> io::Result<Vec<Vec<u8>>> {
    let mut images = Vec::with_capacity(FILES.len());
    for &(name, size, crc) in FILES {
        let problem = || {
            io::Error::new(
                io::ErrorKind::InvalidData,
                format!("缺少或损坏了 {name}。请把整个 ZIP 解压到同一文件夹再打开 HLG.exe。"),
            )
        };
        let image = std::fs::read(root.join(name)).map_err(|_| problem())?;
        if image.len() != size || crate::checksum::crc32(&image) != crc {
            return Err(problem());
        }
        images.push(image);
    }
    Ok(images)
}

pub fn prepare() -> io::Result<()> {
    if ART.get().is_some() {
        return Ok(());
    }
    let exe = std::env::current_exe()?;
    let parent = exe
        .parent()
        .ok_or_else(|| io::Error::other("找不到程序目录。"))?;
    let images = read(parent)?;
    let _ = ART.set(images);
    Ok(())
}

fn images() -> &'static [Vec<u8>] {
    #[cfg(test)]
    return ART.get_or_init(|| {
        FILES
            .iter()
            .map(|(name, _, _)| {
                std::fs::read(
                    Path::new(env!("CARGO_MANIFEST_DIR"))
                        .join("assets")
                        .join(&name[4..]),
                )
                .unwrap()
            })
            .collect()
    });
    #[cfg(not(test))]
    ART.get().expect("Call prepare before opening the player")
}

pub fn get(index: usize) -> &'static [u8] {
    &images()[index]
}

pub fn for_export() -> impl Iterator<Item = (&'static str, &'static [u8])> {
    FILES
        .iter()
        .enumerate()
        .map(|(i, (name, _, _))| (*name, get(i)))
}

#[cfg(test)]
mod tests {
    #[test]
    fn uses_only_known_images() {
        assert!(!super::FILES.is_empty());
        for (idx, &(name, size, crc)) in super::FILES.iter().enumerate() {
            let b = super::get(idx);
            assert_eq!(b.len(), size);
            assert_eq!(crate::checksum::crc32(b), crc);
            assert!(name.starts_with("art/") && name.ends_with(".png"));
        }
    }
}
