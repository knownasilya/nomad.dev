---
categories:
  - Announcements
  - Releases
date: "2026-12-15"
description: Drives can put widgets on your home page, on your computer and your phone. And the drive editor learns new tricks, with VS Code's own workbench to try in Settings → Experimental.
title: "Nomad 1.73: widgets from your drives, and a VS Code editor"
---

Everything below is in [Nomad 1.73](https://github.com/knownasilya/nomad/releases/tag/v1.73.0). Your app updates itself, or you can download it from the release page.

## Widgets from your drives

A drive can now offer small pages for your home page, called widgets. Your garden club's drive might offer its newest posts, the shed's weather station its latest reading, and the watering rota whose turn it is this week. Each one shows on your home page as a card, next to your Jobs, calendar and Notes.

<img src="/posts/whats-new-in-1-73/home-widgets.webp" width="760" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A home page with Notifications, Jobs, Coming up and Latest files, and three widgets from the Riverside Garden Club drive: Latest posts, Weather station showing 6 degrees and 3.2 mm of rain, and Watering rota with You marked Your turn." />

Nothing is added for you. You pick a widget from **Customize → Add a Widget From a Drive…** on the home page, which lists the widgets of the drives in that Space, or from the drive's site info panel.

<img src="/posts/whats-new-in-1-73/add-widget.webp" width="460" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Add a widget from a drive dialog lists the Riverside Garden Club's three widgets, each with a description and how it stays fresh: Live, Updates every 5 minutes, or Updates when you refresh it." />

Each card says how it stays fresh. A live widget updates as soon as the drive changes, others reload every few minutes, and some only when you press Refresh. A widget runs in its own sealed frame and can only read its own drive.

The phone's home tab shows the same widgets from the Space you're in, under your shortcuts.

<img src="/posts/whats-new-in-1-73/phone-home.webp" width="300" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's home tab with Latest posts and Weather station from the Riverside Garden Club." />

In My Library, a drive that offers widgets says how many, and which home pages show one:

<img src="/posts/whats-new-in-1-73/library-badges.webp" width="700" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Riverside Garden Club row in My Library's drive list, marked 3 widgets and On Personal's home." />

Making a drive? [Widgets for the home page](/docs/api/developers/home-widgets/) shows how to list them in your `index.json`.

## Try VS Code's workbench as your drive editor

Turn on **Edit drives in VS Code's workbench** in Settings → Experimental, and the drive editor becomes VS Code's own: its file explorer, search across every file, tabs and split editors, the outline, and jumping to a definition in another file.

<img src="/posts/whats-new-in-1-73/vscode-editor.webp" width="760" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The drive editor as VS Code's workbench: the Explorer lists a Recipe site drive's folders and files, app.js is open, and the status bar shows Draft off." />

Nomad's own tools are there too. The status bar turns Draft Mode on and off and publishes your Draft, View File, Open in Terminal, Import, Export, File Details, Fork This Drive and a way back to the classic editor are in the command palette and the menus. The AI Sidebar works with it as it does with the classic editor: it sees the file you have open, asks you to save first, and reloads a file it changed.

<img src="/posts/whats-new-in-1-73/vscode-commands.webp" width="760" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The command palette filtered to Nomad: Copy Link Address, Discard the Draft, Draft Mode, Export, Import Files, Import Folders, Open in New Tab, Open in Terminal, Open in the Classic Editor, Publish the Draft, Skip the Draft, Turn Draft Mode On or Off, View File." />

It's off by default, and the classic editor hasn't changed. Tell us how it goes.

## The classic editor: replace on drop, and pick several files

Drop a file onto the files panel where one with that name is already there, and the editor asks whether to replace it, keep both or skip it.

<img src="/posts/whats-new-in-1-73/replace-on-drop.webp" width="760" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The classic editor asks Replace index.html? A file named index.html is already in the top of this drive. Skip, Keep both or Replace." />

The files panel also picks several files at once with Shift or Cmd/Ctrl clicks, Shift and the arrow keys, or Cmd/Ctrl+A. Delete, drag to move, cut, copy and paste, Duplicate, Copy Paths, Open in New Tabs and Export then act on all of them.

## Fixed

- Forking a collaborative drive works again, from site info, My Library and the file explorer. The fork gets a copy of the files, without the original's editors and invite links.
- The fork dialog's hint no longer covers the Label field.
