---
categories:
  - Announcements
  - Releases
date: "2026-12-10"
description: The Explorer can reload its side panel when the file it shows changes, the window drags by its top bar with the sidebar collapsed, and your AI tells you where to turn on the Linux machine.
title: "Nomad 1.63: a side panel that keeps up"
---

Everything below is in [Nomad 1.63](https://github.com/knownasilya/nomad/releases/tag/v1.63.0). Your app updates itself, or you can download it from the release page.

## The Explorer's side panel keeps up

The Explorer's **Settings** menu has a new switch: **Reload the side panel when the file changes**. It's off until you turn it on, and the Explorer remembers it.

![The Explorer with its Settings menu open, and Reload the side panel when the file changes ticked](/posts/whats-new-in-1-63/explorer-setting.webp)

While it's on, the panel on the right follows the file it shows. When that file changes on the drive, from the editor, another tab, your AI, a Job or someone else who writes the drive, the preview and its size update in place, without flashing a loading message. Pictures, video and audio show the new version too.

![The side panel before and after a change: the grocery list grows from three items to five, and the size from 37 bytes to 87](/posts/whats-new-in-1-63/explorer-reload.webp)

It works on an open file too (`nomad://explorer/<drive>/notes/todo.md`): the whole view reloads when that file changes. Only the file the panel shows is watched, so other files changing don't reload it, and edits staged in your Draft wait until you publish them. Folder listings already updated on their own, and still do.

The Settings menu also has a dark mode now.

## Drag the window by its top bar

With the tab sidebar collapsed, there was nothing to grab to move the window. Now the empty parts of the top bar drag it: the space by the window buttons and the gaps between the toolbar buttons. The buttons and the address bar still click as before.

![The top bar before and after: red shows the parts that now drag the window, around the buttons and the address bar](/posts/whats-new-in-1-63/drag-top-bar.webp)

## Your AI knows where the Linux machine is

When the [Linux machine](/posts/whats-new-in-1-61/) is off and you ask the AI for something that needs a terminal, such as running or installing a program, it now says the machine is there and that you turn it on in Nomad on your computer, under **Settings → Experimental → Linux machine**. Before, it didn't know about the machine, so on the phone it just said it had no terminal.

![Settings, Experimental: the Linux machine section with the Run Linux programs inside Nomad box](/posts/whats-new-in-1-63/linux-setting.webp)

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
