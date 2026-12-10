---
categories:
  - Announcements
  - Releases
date: "2026-12-10"
description: Drag files and folders from your computer into the code editor to add them to a drive, move files between folders by dragging, and Import works again.
title: "Nomad 1.62: drop files into the editor"
---

Everything below is in [Nomad 1.62](https://github.com/knownasilya/nomad/releases/tag/v1.62.0). Your app updates itself, or you can download it from the release page.

## Drop files into the editor

The code editor (**Developer → Toggle Editor**) now takes files dragged from your computer. Drop them on the files panel and they go into the folder under the pointer. That folder lights up while you drag, and a closed folder opens if you hold the files over it for a moment, so you can drop deeper. Drop a whole folder and it keeps its layout.

![The editor's files panel while files are dragged over it: the img folder and the files in it are highlighted blue](/posts/whats-new-in-1-62/drop-on-folder.webp)

Drop them on the code instead and they go into the open file's folder, and the first file opens so you can start editing.

![The editor with a dashed blue box over the code that says Drop to add to /js](/posts/whats-new-in-1-62/drop-on-code.webp)

If a file with the same name is already there, the editor asks before replacing it. Cancel adds only the new files. In Draft Mode, dropped files are staged in your Draft like any other edit.

![The editor after a drop: three new SVG files in the img folder and a green note that says Added 3 files to /img](/posts/whats-new-in-1-62/added.webp)

## Move files by dragging

Drag a file or folder in the files panel onto another folder to move it there. Drag one into your code and the editor writes its path from the file you have open, like `./util.js` or `../img/logo.png`.

## Import works again

**Import Files** and **Import Folders** did nothing on the drives Nomad makes today: they wrote through an older path that never finished on those drives. They work now, and so does **Export**. Import is also easier to find. It's in the right-click menu of every file and folder in the files panel, and there's an Import button at the top of the panel.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
