//! qr: a QR code for a link or any text, saved as an SVG image.
//!   qr https://example.com             writes qr.svg
//!   qr https://example.com code.svg    writes code.svg

use qrcodegen::{QrCode, QrCodeEcc};
use toolbox::*;

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    if args.is_empty() || args[0] == "--help" || args[0] == "-h" {
        println!("usage: qr <text> [out.svg]\nMakes a QR code for a link or any text and saves it as an SVG image (qr.svg if no name is given).");
        return;
    }
    let code = QrCode::encode_text(&args[0], QrCodeEcc::Medium).unwrap_or_else(|_| fail("too much text for one QR code"));
    let n = code.size();
    let border = 4;
    let mut path = String::new();
    for y in 0..n {
        for x in 0..n {
            if code.get_module(x, y) {
                path.push_str(&format!("M{},{}h1v1h-1z", x + border, y + border));
            }
        }
    }
    let size = n + border * 2;
    let svg = format!("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 {size} {size}\" width=\"{px}\" height=\"{px}\" shape-rendering=\"crispEdges\">\n<rect width=\"100%\" height=\"100%\" fill=\"#fff\"/>\n<path d=\"{path}\" fill=\"#000\"/>\n</svg>\n", px = size * 8);
    let out = args.get(1).cloned().unwrap_or_else(|| "qr.svg".into());
    emit(&svg, Some(&out));
    println!("{n}×{n} QR code for {} characters", args[0].chars().count());
}
