---
categories:
  - Announcements
  - Releases
date: "2026-12-06"
description: Nomad on Android is now an everyday browser. Make it your default browser, keep your tabs when Android closes the app, touch and hold a link for more, find text in a page, and use back the way you do in Chrome.
title: "Nomad 1.55: an everyday browser on Android"
---

Everything below is in [Nomad 1.55](https://github.com/knownasilya/nomad/releases/tag/v1.55.0). Your app updates itself, or you can download it from the release page.

This release is about the phone. The last one made Nomad a better daily browser on your computer. This one does the same for Android.

## Make Nomad your default browser

Nomad can now be Android's default browser. Open **Settings → Browser** and tap **Make Nomad your default browser**. Android asks you to confirm, or opens its Default apps settings if it won't ask again.

![The phone's Settings in light and dark, with a new Browser section: "Make Nomad your default browser. Links you tap in other apps open here, in a new tab, and back takes you to the app."](/posts/whats-new-in-1-55/default-browser.webp)

- A link you tap in another app opens in a new tab in Nomad. Press back on that first page, and you are back in the app you came from.
- **Share → Nomad** from another app opens the link you shared, or searches for the text.
- Select text anywhere and pick **Nomad** in the menu to search for it.

## Your tabs are there when you come back

Android often closes a browser that sits in the background. Until now, that lost all your tabs. Now each Space keeps its tabs, with their back and forward history. When Nomad starts, only the tab on screen loads. The rest load when you open them, so 40 tabs start as fast as one.

A tab you leave and come back to also shows the page you were on, not the first page it opened.

## Touch and hold a link

Touch and hold a link for a menu: **Open in new tab**, **Copy link address**, **Copy link text** and **Share link**. A new tab opens in the background, next to the tab you are on. Touch and hold an image to open it in a new tab, copy its address or share it. Touch and hold plain text still selects it.

![A link menu over a blog post in light and dark, for the link "how the meadow changed month by month": Open in new tab, Copy link address, Copy link text and Share link](/posts/whats-new-in-1-55/link-menu.webp)

## Find in page, and the desktop site

The menu has three new items: **Share…**, **Find in page** and **Desktop site**.

![The browser menu in light and dark, with Share…, Find in page and Desktop site under the Forward, Reload, Bookmark, Copy link, Name and Home buttons](/posts/whats-new-in-1-55/menu.webp)

**Find in page** puts a search field where the address bar was. It marks every match, ignoring case and accents, and shows where you are, such as 3/6. The arrows step through the matches. Back closes it.

![Find in page in light and dark: "meadow" in the search field, 3/6, and every "meadow" on the page marked, the current one in orange](/posts/whats-new-in-1-55/find-in-page.webp)

**Desktop site** asks the site for the page it gives a computer. The tab remembers it.

## Back works like Chrome

- **Back follows the page.** Some pages change their own address after they load, Google among them. Back could show the same page again, or go round in a loop. Now back goes where the page's own history goes.
- **Back from a tab you opened from a link** closes that tab and takes you to the tab it came from. These tabs now open next to that tab too.
- **The address bar keeps up.** On sites that change pages without loading a new one, such as YouTube, GitHub and Reddit, the address bar now shows the page you are on.

## Swipe between tabs, and undo a close

- Swipe along the address bar to move to the tab beside the one you are on.
- After you close a tab, or **Close all**, the tab grid shows **UNDO** for a moment.
- Close the tab on screen, and you see the tab before it, not the last tab.

![The tab grid in light and dark with four tabs and a bar at the bottom: "Closed Weather · Lisbon" and UNDO](/posts/whats-new-in-1-55/tab-grid-undo.webp)

## Also in 1.55

The strip under Android's navigation bar now takes the page's color, so the page no longer ends in a band of another color.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
