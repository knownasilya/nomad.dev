---
categories:
  - Announcements
  - Releases
date: "2026-12-07"
description: See inside your durable objects with the new Objects Inspector, and work with a drive's files in a real tree in the code editor.
title: "Nomad 1.59: an inspector for your durable objects"
---

Everything below is in [Nomad 1.59](https://github.com/knownasilya/nomad/releases/tag/v1.59.0). Your app updates itself, or you can download it from the release page.

## The Objects Inspector

[Durable objects](/docs/api/apis/nomad.objects/) came in 1.58. Now you can see what they do. Open **Objects Inspector** from the browser menu, or go to `nomad://objects`. On a drive with objects, **Site info → Tools → Inspect objects** opens the inspector on that drive's objects.

The list on the left shows every object this computer opens, grouped by drive. A green dot means it runs, a red dot means its code has an error. Pick one to see its status at the top: whether this computer writes the drive, which Device runs the alarms, who is online, how many messages there are, and how many were refused.

![The Objects Inspector in light and dark: the Corner Bakery's orders object, with its nine messages newest first. Each shows its action and arguments, who sent it, and Applied, except one order refused because "Pie" isn't on the menu](/posts/whats-new-in-1-59/objects-messages.webp)

- **Messages** lists every call in the order every Device runs them. Each one says who sent it (a Writer, a visitor through a Writer, or an alarm) and what happened: applied, or refused with the reason your code gave.
- **State** shows the object's raw state as a tree you can open.
- Click a message to see the state **right after it**. It's like going back in time, and your live object doesn't change. **Back to now** returns.

![Light and dark: the State tab showing the state right after message #5, with open, menu, orders and next, and a Back to now button](/posts/whats-new-in-1-59/objects-time-travel.webp)

- **Alarms** lists what is waiting to run and when. **Fire now** runs one at once, so you don't have to wait to test it.
- **Code** shows `/objects/<name>.js` and the error, if it doesn't load.
- **Call** runs an action with the arguments you type. It is a real call: every Device sees it.

![Light and dark: the Alarms tab with one late alarm due in 26 minutes and a Fire now button](/posts/whats-new-in-1-59/objects-alarms.webp)

The page updates as new messages arrive. **Stop keeping** stops this computer opening the object when Nomad starts.

## A file tree in the code editor

The drive editor's files panel is now a tree. Folders open in place, so you see where a file sits. When you open a file, its folders open too, and the folders you opened stay open while the panel is hidden.

Adding and renaming happen in the tree too. **New file**, **New folder** and **Rename** show a name field right where the file will go: press Enter to keep it, or Escape to cancel. If the name is already taken, or isn't a valid name, the field says why.

![The editor in dark: on the left, a new pear-crumble.md being named inside the desserts folder; on the right, "notes.md is already here" under the name field](/posts/whats-new-in-1-59/editor-tree.webp)

- You can rename a **folder** on a collaborative drive now. Its files move with it, and a file you have open follows.
- A new folder stays in the tree until you add a file to it, because a drive keeps no empty folders.
- The tree works from the keyboard: arrow keys to move and open folders, Enter to open a file, and F2 to rename.

The editor's tab has a new icon too. The old gray pen was hard to see on a dark tab bar.

![The editor's tab before and after, in dark and light: a gray pen icon, then a purple tile with a white code sign](/posts/whats-new-in-1-59/editor-tab-icon.webp)

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
