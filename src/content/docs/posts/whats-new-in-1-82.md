---
categories:
  - Announcements
  - Releases
date: "2026-12-23"
description: Force Close Tab closes a tab that won't let go, closed windows come back after a restart, and fixes for sign-in popups, saving passwords, downloads and white windows.
title: "Nomad 1.82: Force Close Tab"
---

Everything below is in [Nomad 1.82](https://github.com/knownasilya/nomad/releases/tag/v1.82.0). Your app updates itself, or you can download it from the release page.

## Force Close Tab

Some pages ask "Leave this site?" every time you close them, and now and then a tab could get stuck while closing. Right-click the tab and choose **Force Close Tab**, or pick it from the **File** menu. The tab closes without asking its page, and its page stops right away.

<img src="/posts/whats-new-in-1-82/force-close-tab.webp" width="420" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A tab's right-click menu in the sidebar with Force Close Tab highlighted, between Close Tab and Close Other Tabs." />

A plain **Close Tab** that runs into an error now closes the tab the same way, instead of leaving it behind in the sidebar.

## Reopen a closed window, even after a restart

Closed a window by mistake? **File → Reopen Closed Window** brings it back with its tabs. Closed windows are now kept across restarts too, and so is the session you leave when you pick **Start New Session** after a crash. The tray's **Restore last window** uses the same list.

<img src="/posts/whats-new-in-1-82/reopen-closed-window.webp" width="289" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Nomad's File menu with Reopen Closed Window highlighted, under Reopen Closed Tab and above Close Tab, Force Close Tab and Close Window." />

## Fixes

- **No more white windows.** On a Mac, a window could go white after the display slept. Nomad now redraws its windows when the Mac wakes, the screen unlocks or a display changes. If a page's process ends, the browser's own parts (the tab bar, location bar, menus and site info) reload at once, and a tab reloads when you show it.
- **Sign-in popups that open in a tab work.** A page that opens a sign-in in a new tab (Canny's Google sign-in, for one) can now get the result back, so the tab closes and you're signed in.
- **The save password prompt stays open.** Most sign-in pages go to a new address right after you sign in, which used to close the prompt before you could answer it.
- **Downloads in every Space.** A download from a tab in a Space other than your first one now shows on the Downloads page, and Save Link As works there. A file whose server doesn't say its size (Google's Android Studio downloads, for example) shows a moving bar and how much has arrived, then its real size when it's done.

<img src="/posts/whats-new-in-1-82/downloads.webp" width="700" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Downloads page: one finished 1.41GB download with Show in folder, and one running with a moving bar and 170.14MB (32MB/s) so far." />
