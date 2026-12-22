---
categories:
  - Announcements
  - Releases
date: "2026-12-22"
description: Move a tab to another Space from its right-click menu, see only this Space's tabs from your other devices in the sidebar, and links from other apps now land on your pinned tab.
title: "Nomad 1.81: move a tab to another Space"
---

Everything below is in [Nomad 1.81](https://github.com/knownasilya/nomad/releases/tag/v1.81.0). Your app updates itself, or you can download it from the release page.

## Move a tab to another Space

Opened something in the wrong Space? Right-click the tab and choose **Move to Space**. The submenu lists your other Spaces, each with a dot in its color.

<img src="/posts/whats-new-in-1-81/move-to-space.webp" width="420" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A tab's right-click menu in the sidebar with Move to Space open, listing Work with a red dot and Home with a green dot." />

Each Space keeps its own sign-ins, so the tab's pages open again in the Space you picked. A split view moves as one tab with both its panes, and a moved tab loads when you first show it there. A pinned tab takes its pin along, as long as you can change the pins in both Spaces. Your window stays on the Space it was showing.

<img src="/posts/whats-new-in-1-81/moved-split-view.webp" width="630" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Work Space after a move: a split view tab with Notes on the left and Calendar on the right." />

## Only this Space's tabs from your other devices

The sidebar's **Devices** view now lists the tabs your other devices have open in the Space you're in, grouped by device, so your work tabs don't crowd your home ones. When no other device has tabs in this Space, it says so and links to **History**, which still lists every Space.

<img src="/posts/whats-new-in-1-81/device-tabs.webp" width="240" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The sidebar's Devices view: Pixel 8, connected, with Lentil soup and Hacker News open, and Studio Mac, updated 1 hour ago, with Lentil - Wikipedia open." />

## Fixes

- **Links to a pinned page show its pinned tab.** A link from another app for one of your pinned pages used to open a second, unpinned tab, or seem to do nothing when the pinned tab was already in front. Now Nomad shows the pinned tab, takes it back to the pinned page if it had moved on, and opens it again if it was closed.
- **No Remove during a computer move.** While a [move to a new computer](/docs/api/help/move-to-a-new-computer/) is running, Settings → Devices shows **Taking over** and **Being replaced** on the two computers instead of a Remove button, so neither can be removed halfway through.

<img src="/posts/whats-new-in-1-81/move-devices.webp" width="615" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Settings → Devices during a move: Studio iMac is marked Taking over and Old MacBook Being replaced, with only an edit button each, while Pixel 8 still has Remove." />
