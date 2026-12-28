//! IEEE CRC-32 for ZIP entries and packed artwork.
pub const CRC: [u32; 256] = {
    let mut table = [0; 256];
    let mut n = 0;
    while n < table.len() {
        let mut v = n as u32;
        let mut bit = 0;
        while bit < 8 {
            v = if v & 1 != 0 {
                (v >> 1) ^ 0xedb88320
            } else {
                v >> 1
            };
            bit += 1;
        }
        table[n] = v;
        n += 1;
    }
    table
};

#[cfg(feature = "external-art")]
pub fn crc32(bytes: &[u8]) -> u32 {
    !bytes
        .iter()
        .fold(!0u32, |crc, &b| CRC[(crc as u8 ^ b) as usize] ^ (crc >> 8))
}
