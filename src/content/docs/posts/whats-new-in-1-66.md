---
categories:
  - Announcements
  - Releases
date: "2026-12-11"
description: Allow AI commands like one you just said yes to, fullscreen that fills the window, code that scrolls sideways in the editor, and drive names on the phone.
title: "Nomad 1.66: say yes once to commands like this"
---

Everything below is in [Nomad 1.66](https://github.com/knownasilya/nomad/releases/tag/v1.66.0). Your app updates itself, or you can download it from the release page.

## Allow commands like this one

When your AI wants to run a command in your [Linux machine](/docs/api/advanced/webterm/#linux-commands-experimental), it asks first. Saying yes to every `git status` in a long chat got old, so the prompt now has three answers:

- **Only this time**, as before.
- **Allow commands that start with `git status` or `npm test`** in that drive for the rest of the chat.
- **Allow all Linux commands** for the rest of the chat.

![The AI assistant asks to run git status --short && npm test in My blog. Only this time is picked; the other choices allow commands that start with git status or npm test in My blog, or all Linux commands, for the rest of this chat](/posts/whats-new-in-1-66/similar-prompt.webp)

"Starts the same way" means the same program and, for tools that have them, the same subcommand: `git status`, `npm run build`, `python3 gen.py`. A later command runs without asking only if every part of it was allowed, in the same drive with the same access. Lines that could run anything, like `$(…)`, `sh -c`, `xargs` or a write to a file with `>`, always ask. The phone's prompt has the same choices.

The AI in the [drive terminal](/docs/api/advanced/webterm/) gets the same idea: a command that changes the drive offers **Allow `rm` for this chat** beside Run it and Don't, and later lines with only allowed commands run on their own, marked "Ran without asking".

![The drive terminal's AI removes two old post.json files. The second rm ran without asking, because commands like it were allowed in this chat](/posts/whats-new-in-1-66/terminal-allowed.webp)

## The AI can put any file in a Draft

When a drive's changes stage in a Draft (always from the phone's AI panel, or with Draft Mode on), the AI could only stage text files. Pictures and 3D models it made went to Assets instead. Now `writeDriveFile` takes binary files, and a Linux command with write access mounts the drive as its Draft, so everything the command writes stages there and the Draft banner counts it. A staged file can be up to 8 MB.

## Fullscreen fills the window

When a site went fullscreen, such as a video's fullscreen button or a game, the window went fullscreen but the page stayed under the tab strip and the location bar. Now the page fills the whole window. <kbd>Esc</kbd>, switching tabs, closing the tab or leaving the window's fullscreen take it back out.

![Before: a game in fullscreen still sits under the tab strip, the location bar and the status bar. After: it fills the window](/posts/whats-new-in-1-66/fullscreen-before-after.webp)

A prompt that comes up while a page is fullscreen, like a game asking to lock your cursor, now shows on top of the page and names the site, and the page stays fullscreen. A yes to locking the cursor is remembered for the site, since games ask again after every <kbd>Esc</kbd>.

![A fullscreen game with a prompt at the top: 127.0.0.1 wants to lock your cursor, with Block and Allow](/posts/whats-new-in-1-66/fullscreen-prompt.webp)

On Android, a video's fullscreen button now fills the screen, and back leaves fullscreen before it leaves the page.

## Long lines scroll sideways in the editor

The drive editor wrapped every long line onto the next row, which broke up code. Now a long line of code runs on to the right and the editor scrolls sideways, so lines keep their shape.

![The editor scrolled sideways on a file with long lines of code](/posts/whats-new-in-1-66/editor-scrolled.webp)

Markdown and plain text still wrap. The new word wrap button in the toolbar, or <kbd>Alt</kbd>+<kbd>Z</kbd> (<kbd>⌥</kbd><kbd>Z</kbd> on a Mac), turns wrapping on or off, and Nomad remembers it separately for code and for prose.

![The same file with word wrap turned on: long lines fold under themselves, and the wrap button in the toolbar is on](/posts/whats-new-in-1-66/editor-wrap.webp)

## On the phone

**Drive names in My Library.** A drive added on your computer used to show as its key on the phone until you opened it. My Library now looks up each drive's name and keeps it, so the next time you open it every drive has its name straight away, renamed ones included.

![My Library on the phone. Before: three drives show as keys. After: Trip to Lisbon, Book club and Photo album](/posts/whats-new-in-1-66/phone-library-names.webp)

**Tab thumbnails stay.** The tab grid keeps each tab's picture, so after the app restarts, or when you come back to a Space, every tab shows how it last looked without loading its page.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
