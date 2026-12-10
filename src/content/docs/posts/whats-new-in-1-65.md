---
categories:
  - Announcements
  - Releases
date: "2026-12-10"
description: The drive terminal's command line takes several lines. Shift+Enter adds one, a paste keeps its lines, and Enter runs them in order.
title: "Nomad 1.65: several lines in the terminal"
---

Everything below is in [Nomad 1.65](https://github.com/knownasilya/nomad/releases/tag/v1.65.0). Your app updates itself, or you can download it from the release page.

## A command line with several lines

The [drive terminal](/docs/api/advanced/webterm/) used to take one line at a time, and a paste with several lines was joined into one with `;`. Now the command line grows with what you type:

- <kbd>Shift</kbd>+<kbd>Enter</kbd> adds a line.
- A line that ends with `\` carries on to the next one when you press <kbd>Enter</kbd>, as in a shell.
- A paste keeps its lines, and <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes it.

<kbd>Enter</kbd> runs it all like a small script: one command a line, in order. `&&` at the end of a line still waits for that command to work before running the next. The hint under the command line says what <kbd>Enter</kbd> will do.

![The drive terminal in Garden blog with three commands on four lines: cd posts, ls -l with a backslash carrying on to the next line, and pwd. The hint says Enter runs 3 commands, one after another](/posts/whats-new-in-1-65/typing.webp)

A newline inside quotes stays in the word, so `write notes.md "first line` <kbd>Shift</kbd>+<kbd>Enter</kbd> `second line"` writes a file with two lines.

## Ask the AI with pasted code

After `?` or `ai`, everything you typed or pasted is the question, newlines, `;` and `>` included. Paste a function under your question and the AI gets all of it. Before, `? why does a; b fail` asked "why does a" and then ran `b`.

![The script's output, then a question for the AI with a pasted for loop under it. The hint says Enter asks the AI all 4 lines](/posts/whats-new-in-1-65/ai-question.webp)

<kbd>↑</kbd> and <kbd>↓</kbd> move between the lines and reach your history from the first and the last one, and <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>E</kbd>, <kbd>U</kbd> and <kbd>K</kbd> work on the line the caret is on. A long command now wraps under the prompt, as it does in a terminal.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
