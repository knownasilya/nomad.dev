//! Shared helpers: a small CSV reader, number parsing and file output.

use std::fs;
use std::io::{self, Write};
use std::process::exit;

/// Read a whole file, or stop with a message that names it.
pub fn read(path: &str) -> String {
    match fs::read_to_string(path) {
        Ok(s) => s,
        Err(e) => fail(&format!("can't read {path}: {e}")),
    }
}

/// Write `text` to `out` when given, else print it.
pub fn emit(text: &str, out: Option<&String>) {
    match out {
        Some(path) => {
            if let Some(dir) = std::path::Path::new(path).parent() {
                if !dir.as_os_str().is_empty() {
                    let _ = fs::create_dir_all(dir);
                }
            }
            if let Err(e) = fs::write(path, text) {
                fail(&format!("can't write {path}: {e}"));
            }
        }
        None => {
            let _ = io::stdout().write_all(text.as_bytes());
        }
    }
}

pub fn fail(msg: &str) -> ! {
    eprintln!("{msg}");
    exit(1)
}

/// Parse CSV text into rows of fields. Handles quoted fields, "" escapes,
/// commas and newlines inside quotes, and CRLF line ends.
pub fn parse_csv(text: &str) -> Vec<Vec<String>> {
    let mut rows = Vec::new();
    let mut row = Vec::new();
    let mut field = String::new();
    let mut quoted = false;
    let mut chars = text.chars().peekable();
    while let Some(c) = chars.next() {
        if quoted {
            match c {
                '"' if chars.peek() == Some(&'"') => {
                    field.push('"');
                    chars.next();
                }
                '"' => quoted = false,
                _ => field.push(c),
            }
            continue;
        }
        match c {
            '"' => quoted = true,
            ',' => row.push(std::mem::take(&mut field)),
            '\r' => {}
            '\n' => {
                row.push(std::mem::take(&mut field));
                if !(row.len() == 1 && row[0].is_empty()) {
                    rows.push(std::mem::take(&mut row));
                }
                row.clear();
            }
            _ => field.push(c),
        }
    }
    if !field.is_empty() || !row.is_empty() {
        row.push(field);
        rows.push(row);
    }
    rows
}

pub fn number(s: &str) -> Option<f64> {
    let t = s.trim().replace(',', "");
    if t.is_empty() {
        return None;
    }
    t.parse::<f64>().ok()
}

/// A number with at most two decimals and no trailing zeros.
pub fn fmt(n: f64) -> String {
    let s = format!("{:.2}", n);
    let s = s.trim_end_matches('0').trim_end_matches('.');
    if s == "-0" { "0".into() } else { s.into() }
}
