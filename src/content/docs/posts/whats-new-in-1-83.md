---
categories:
  - Announcements
  - Releases
date: "2026-12-23"
description: Undo a closed tab right from the sidebar, Touch ID before a saved password is filled, shown or copied, and closing a sign-in tab goes back to the page that opened it.
title: "Nomad 1.83: undo a closed tab"
---

Everything below is in [Nomad 1.83](https://github.com/knownasilya/nomad/releases/tag/v1.83.0). Your app updates itself, or you can download it from the release page.

## Undo a closed tab

Close a tab by mistake and the Tab Sidebar now shows **Closed** with the tab's name and an **Undo** button at its bottom. It stays for 8 seconds, and for as long as your pointer is on it. **Undo** puts the tab back exactly where it was, between the same tabs, and shows it. A pinned tab comes back as its pin's tab.

<img src="/posts/whats-new-in-1-83/undo-closed-tab.webp" width="220" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The bottom of the Tab Sidebar: a bar reading Closed General · … with a blue Undo button, above the Personal Space." />

If you closed the last tab in a Space, Undo also closes the empty New Tab that took its place. **Reopen Closed Tab** (Cmd/Ctrl+Shift+T, the File menu or a tab's menu) now puts tabs back in their old place too.

## Touch ID for your saved passwords

On a Mac with Touch ID, Nomad now asks for your fingerprint before it fills a saved password into a page, or shows or copies one in **My Library → Passwords**. One Touch ID lasts a minute, so showing and then copying a password asks once, and locking the screen or sleeping ends it. Saving a password and Suggest Strong Password don't ask.

<img src="/posts/whats-new-in-1-83/passwords-touch-id.webp" width="700" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="My Library's Passwords page with two switches: Offer to save passwords when I sign in, and Ask for Touch ID before filling, showing or copying a password, both on, above one saved login." />

The new **Ask for Touch ID before filling, showing or copying a password** switch on that page is on by default. Turning it off asks for Touch ID too, so someone at your unlocked computer can't switch it off and read your passwords. Where Touch ID can't ask (Linux, a Mac without a sensor, a closed lid), nothing changes.

## Fixes

- **Closing a sign-in tab goes back to its page.** When a page opens a tab (a sign-in, for one) and that tab closes, Nomad now shows the page that opened it, as long as you didn't go to another tab in between. Before, you landed on whatever tab sat to its right.
