//! wordfreq: the words a text file uses most.
//!   wordfreq notes.md          the top 10
//!   wordfreq notes.md --top 25

use std::collections::HashMap;
use toolbox::*;

const SKIP: &[&str] = &["the", "and", "for", "are", "but", "not", "you", "with", "this", "that", "from", "they", "have", "was", "were", "has", "had", "its", "our", "your", "into", "than", "then", "them", "when", "what", "will", "would", "there", "their", "which", "about", "can", "all", "one", "out", "just", "more", "some", "also", "very"];

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    if args.is_empty() || args[0] == "--help" || args[0] == "-h" {
        println!("usage: wordfreq <file> [--top N]\nCounts the words in a text file, leaving out short and common ones.");
        return;
    }
    let top = args.iter().position(|a| a == "--top").and_then(|p| args.get(p + 1)).and_then(|n| n.parse().ok()).unwrap_or(10usize);
    let text = read(&args[0]).to_lowercase();
    let mut counts: HashMap<String, usize> = HashMap::new();
    let mut total = 0;
    for w in text.split(|c: char| !(c.is_alphanumeric() || c == '\'')) {
        let w = w.trim_matches('\'');
        if w.chars().count() < 3 || SKIP.contains(&w) || w.chars().all(|c| c.is_ascii_digit()) {
            continue;
        }
        total += 1;
        *counts.entry(w.to_string()).or_default() += 1;
    }
    let mut list: Vec<_> = counts.into_iter().collect();
    list.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(&b.0)));
    let most = list.first().map(|x| x.1).unwrap_or(1);
    let width = list.iter().take(top).map(|x| x.0.chars().count()).max().unwrap_or(0);
    for (w, n) in list.iter().take(top) {
        let bar = "█".repeat(((*n as f64 / most as f64) * 24.0).ceil() as usize);
        println!("{w:<width$}  {n:>3}  {bar}");
    }
    println!("{total} words, {} different", list.len());
}
