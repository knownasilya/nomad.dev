---
categories:
  - Announcements
  - Releases
date: "2026-12-10"
description: The ~ key opens the drive terminal on your private drive, your Spaces' drives and in the Explorer, and Open in Terminal starts it in the folder you right-clicked.
title: "Nomad 1.64: open the terminal where you are"
---

Everything below is in [Nomad 1.64](https://github.com/knownasilya/nomad/releases/tag/v1.64.0). Your app updates itself, or you can download it from the release page.

## Open in Terminal

Right-click a folder or a file and choose **Open in Terminal**. The drive terminal opens under the page, already in that folder. It's in three places:

- the right-click menu of any page on a hyper:// drive, next to **Explore Files**,
- the Explorer's menus, for a folder, a file or the folder you're in,
- the editor's files panel, for a file or a folder.

![The Explorer with the posts folder selected and its menu open: Open in New Tab, Copy Address, Copy Path, Open in Terminal, Rename, Delete](/posts/whats-new-in-1-64/explorer-menu.webp)

If the terminal is already open, it doesn't start over: it moves to the new folder and shows the move as a `cd`, so what you ran before stays on screen.

![The drive terminal in Garden blog: ls in /posts, then cd ~/images from Open in Terminal, then ls shows frost.jpg](/posts/whats-new-in-1-64/terminal-cd.webp)

## ~ works in more places

Pressing <kbd>~</kbd> on a page of a drive you can edit opens the terminal, but it did nothing on your private drive (`hyper://private/`) or on a Space's own drive. Those are always yours, so <kbd>~</kbd> opens the terminal there now. It also works in the Explorer (`nomad://explorer`), and on keyboards where <kbd>Shift</kbd>+<kbd>\`</kbd> is a dead key, such as US International or ABC – Extended on a Mac. As before, it does nothing while you're typing in a field, and <kbd>Ctrl</kbd>+<kbd>\`</kbd> opens the terminal anywhere.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
