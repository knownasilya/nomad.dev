---
categories:
  - Announcements
  - Releases
date: "2026-12-24"
description: Stop now stops a download, the Undo bar for a closed tab can be dismissed, and a computer you pair keeps one Personal Space with your other Devices.
title: "Nomad 1.84: Stop stops downloads"
---

Everything below is in [Nomad 1.84](https://github.com/knownasilya/nomad/releases/tag/v1.84.0). Your app updates itself, or you can download it from the release page.

## Stop stops a download

A link to a file starts a download, and before, the tab's Stop button turned back into Reload at once while the file kept coming. Now the tab the download came from, and **My Library → Downloads**, show **Stop** until the download ends, and Stop cancels it.

<img src="/posts/whats-new-in-1-84/downloads-stop.webp" width="535" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Downloads page in My Library with two files coming in, and the Stop button (an ×) in the top bar where Reload usually is." />

Stop also stays up while a page is still loading its big files, such as a large image, instead of turning into Reload as soon as the page's text arrived.

## Dismiss the Undo bar

The **Closed · Undo** bar that shows in the Tab Sidebar after you close a tab now has a close button. You can also drag it sideways with the mouse or swipe it sideways on a touchpad, and it slides out. Dismissing it doesn't bring the tab back, and Cmd/Ctrl+Shift+T still does.

<img src="/posts/whats-new-in-1-84/undo-bar-dismiss.webp" width="260" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The bottom of the Tab Sidebar: a bar reading Closed Reader with a blue Undo button and a small × to dismiss it, above the Personal Space." />

## Fixes

- **One Personal Space across your computers.** A computer that joined your other Devices kept the Personal Space it made for itself, so you had two Spaces named Personal, and Notes, Assets, bookmarks and Reader feeds saved on one computer didn't show on the other. Nomad now merges the computer's own Personal into the shared one once it can, carrying its Notes, Assets, Names, calendar, contacts, Reader feeds, home page, bookmarks, drives and pins, and asks to restart. Nothing is deleted.
- **Pinned tabs reach the phone.** Tabs pinned in a Space you made on your computer, before anything else was saved in it, never showed on the phone. They do now.
