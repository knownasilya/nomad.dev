---
categories:
  - Announcements
  - Releases
date: "2026-12-29"
description: Nomad stays smooth while your drives sync and keeps only the open Space in step, drive widgets pin to the sidebar, and the site menu shows what's using the page.
title: "Nomad 1.87: Faster, with widgets in the sidebar"
---

Everything below is in [Nomad 1.87.0](https://github.com/knownasilya/nomad/releases/tag/v1.87.0). Your app updates itself, or you can download it from the release page.

## Smooth scrolling and typing while drives sync

On a busy computer Nomad could stutter: scrolling caught, and keys showed up late. The cause was syncing. When your other Devices or other people changed a drive, Nomad took those changes in as one long run of work on the same thread that handles your clicks, keys and scrolling, sometimes for half a second or more at a time.

Now sync steps aside for you every few milliseconds, so your input goes first and sync carries on in between. In our tests a key press during a big sync waited 30-45 ms instead of 264-532 ms. Typing on a very long page and scrolling a Notes list with hundreds of notes got several times faster too.

## Only the open Space stays in step

Nomad used to open every drive you have when it started and keep all of them in step with every change. Now it keeps open the drives of the Space you're looking at, the sites you host for others, and your own data. Every other drive opens when you use it and closes again after a while. You still get chat messages and notices from your other Spaces, and peers can still get your drives from you. In a test with 24 drives, Nomad started with 13 of them open instead of 27 and used about 10% less CPU, and the more your drives change, the more this saves.

## Pin drive widgets to the sidebar

A drive's [widgets](/docs/api/developers/home-widgets/#in-the-sidebar) can now sit in the sidebar under your pinned tabs, so the weather station or a club's latest posts stay in sight on every page. Each Space has its own shelf of up to six, shared like its pinned tabs, and each widget folds away with the arrow on its title.

<img src="/posts/whats-new-in-1-87/sidebar-widgets.webp" width="635" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Nomad's sidebar with two widgets under the pinned tabs: a weather station showing 6° and rain today, and a Latest posts list from a garden club's drive." />

Pin one with the pin button beside it in the drive's site info panel, or with **Pin to Sidebar** in a home page widget's menu.

<img src="/posts/whats-new-in-1-87/site-info-pin.webp" width="402" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A drive's site info panel listing three widgets, each with Add to Home and a pin button; two of them are pinned." />

## See what's using the page

The menu under the arrow in the location bar now lists what used the page in this tab: an AI Sidebar chat, a Job, or another program on your computer talking to Nomad's AI tools. It says what each one did and when, like reading the page, calling one of its tools or taking a screenshot, and one still at work has a Stop button. While one is working, the arrow turns into a little robot.

<img src="/posts/whats-new-in-1-87/using-this-page.webp" width="278" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The site menu's Using this page section: The AI Sidebar read the page and used its tool plan_trip now, with a Stop button, and a program on this computer took a screenshot a minute ago." />

## Password settings in one place

On **My Library → Passwords**, the gear beside the search field opens the password settings: offering to save passwords, syncing them with your other computers, and Touch ID. A password you show hides itself again after 30 seconds, or as soon as you leave the page.

<img src="/posts/whats-new-in-1-87/password-settings.webp" width="810" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Password settings window over My Library's Passwords page, with switches for offering to save passwords, syncing passwords, passkeys and secrets with other computers, and asking for Touch ID." />

## On the phone

The tab grid's **On your other devices** list now shows only the Space you're in, each computer with its open tabs, like the desktop sidebar.

<img src="/posts/whats-new-in-1-87/phone-tab-grid.webp" width="412" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's tab grid for the Home Space with two tabs, and under it On your other devices: Studio Mac, connected, with Lentil soup and Lentil - Wikipedia." />

## More

- **A Developer menu.** DevTools, the editor, the terminal, the Hypercore devtools and the WebMCP and Objects inspectors moved into a Developer submenu of the main menu (☰), so the menu is shorter.
- **Popups on the phone ask for the microphone and camera.** A sign-in or call popup used to be refused the microphone and camera without a word. Now it asks, naming the site, and its bar has an Open in a tab button.
- **Widget search on the phone.** Searching from the home screen widget while the tab grid was open no longer opens a second browser screen.
