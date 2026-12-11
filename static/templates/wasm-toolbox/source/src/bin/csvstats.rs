//! csvstats: sums, averages and ranges of a CSV file's number columns.
//!   csvstats data.csv              one line per number column
//!   csvstats data.csv --by crop    totals for each value of a column

use std::collections::BTreeMap;
use toolbox::*;

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    if args.is_empty() || args[0] == "--help" || args[0] == "-h" {
        println!("usage: csvstats <file.csv> [--by COLUMN]\nShows count, sum, min, max and mean of each number column,\nor with --by, the totals for each value of that column.");
        return;
    }
    let rows = parse_csv(&read(&args[0]));
    if rows.len() < 2 {
        fail("the file needs a header row and at least one row");
    }
    let head = &rows[0];
    let body = &rows[1..];
    let numeric: Vec<usize> = (0..head.len())
        .filter(|&i| body.iter().all(|r| r.get(i).map_or(true, |v| v.trim().is_empty() || number(v).is_some())))
        .filter(|&i| body.iter().any(|r| r.get(i).and_then(|v| number(v)).is_some()))
        .collect();
    if numeric.is_empty() {
        fail("no number columns found");
    }
    let by = args.iter().position(|a| a == "--by").map(|p| {
        let name = args.get(p + 1).unwrap_or_else(|| fail("--by needs a column name"));
        head.iter().position(|h| h.eq_ignore_ascii_case(name)).unwrap_or_else(|| fail(&format!("no column named {name}; columns: {}", head.join(", "))))
    });
    let mut table: Vec<Vec<String>> = Vec::new();
    match by {
        None => {
            table.push(vec!["column".into(), "count".into(), "sum".into(), "min".into(), "max".into(), "mean".into()]);
            for &i in &numeric {
                let vals: Vec<f64> = body.iter().filter_map(|r| r.get(i).and_then(|v| number(v))).collect();
                let sum: f64 = vals.iter().sum();
                let min = vals.iter().cloned().fold(f64::INFINITY, f64::min);
                let max = vals.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
                table.push(vec![head[i].clone(), vals.len().to_string(), fmt(sum), fmt(min), fmt(max), fmt(sum / vals.len() as f64)]);
            }
        }
        Some(g) => {
            let mut groups: BTreeMap<String, (usize, Vec<f64>)> = BTreeMap::new();
            for r in body {
                let key = r.get(g).cloned().unwrap_or_default();
                let e = groups.entry(key).or_insert_with(|| (0, vec![0.0; numeric.len()]));
                e.0 += 1;
                for (k, &i) in numeric.iter().enumerate() {
                    e.1[k] += r.get(i).and_then(|v| number(v)).unwrap_or(0.0);
                }
            }
            let mut headrow = vec![head[g].clone(), "rows".into()];
            headrow.extend(numeric.iter().filter(|&&i| i != g).map(|&i| format!("{} (sum)", head[i])));
            table.push(headrow);
            let mut list: Vec<_> = groups.into_iter().collect();
            let first = numeric.iter().position(|&i| i != g).unwrap_or(0);
            list.sort_by(|a, b| b.1 .1[first].partial_cmp(&a.1 .1[first]).unwrap());
            for (key, (n, sums)) in list {
                let mut row = vec![key, n.to_string()];
                row.extend(numeric.iter().enumerate().filter(|(_, &i)| i != g).map(|(k, _)| fmt(sums[k])));
                table.push(row);
            }
        }
    }
    let widths: Vec<usize> = (0..table[0].len()).map(|i| table.iter().map(|r| r[i].chars().count()).max().unwrap()).collect();
    let mut out = String::new();
    for (n, r) in table.iter().enumerate() {
        let line: Vec<String> = r.iter().enumerate().map(|(i, v)| {
            let pad = " ".repeat(widths[i] - v.chars().count());
            if i == 0 { format!("{v}{pad}") } else { format!("{pad}{v}") }
        }).collect();
        out.push_str(line.join("  ").trim_end());
        out.push('\n');
        if n == 0 {
            out.push_str(&widths.iter().map(|w| "─".repeat(*w)).collect::<Vec<_>>().join("  "));
            out.push('\n');
        }
    }
    emit(&out, None);
}
