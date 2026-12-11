//! csv2md: turn a CSV file into a Markdown table.
//!   csv2md data.csv            print the table
//!   csv2md data.csv table.md   write it to a file

use toolbox::*;

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    if args.is_empty() || args[0] == "--help" || args[0] == "-h" {
        println!("usage: csv2md <file.csv> [out.md]\nTurns a CSV file into a Markdown table. Number columns are right-aligned.");
        return;
    }
    let rows = parse_csv(&read(&args[0]));
    if rows.is_empty() {
        fail("the file is empty");
    }
    let cols = rows.iter().map(|r| r.len()).max().unwrap_or(0);
    let cell = |r: &Vec<String>, i: usize| r.get(i).map(|s| s.replace('|', "\\|")).unwrap_or_default();
    let numeric: Vec<bool> = (0..cols)
        .map(|i| rows[1..].iter().all(|r| r.get(i).map_or(true, |v| v.trim().is_empty() || number(v).is_some())) && rows.len() > 1)
        .collect();
    let widths: Vec<usize> = (0..cols)
        .map(|i| rows.iter().map(|r| cell(r, i).chars().count()).max().unwrap_or(0).max(3))
        .collect();
    let mut out = String::new();
    for (n, r) in rows.iter().enumerate() {
        out.push('|');
        for i in 0..cols {
            let v = cell(r, i);
            let pad = widths[i] - v.chars().count();
            if numeric[i] && n > 0 {
                out.push_str(&format!(" {}{} |", " ".repeat(pad), v));
            } else {
                out.push_str(&format!(" {}{} |", v, " ".repeat(pad)));
            }
        }
        out.push('\n');
        if n == 0 {
            out.push('|');
            for i in 0..cols {
                let dashes = "-".repeat(widths[i] - 1);
                out.push_str(&if numeric[i] { format!(" {}: |", dashes) } else { format!(" {}- |", dashes) });
            }
            out.push('\n');
        }
    }
    emit(&out, args.get(1));
}
