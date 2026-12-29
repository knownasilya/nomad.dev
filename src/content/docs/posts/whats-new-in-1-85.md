---
categories:
  - Announcements
  - Releases
date: "2026-12-29"
description: Talk to the AI instead of typing, see downloads without leaving the page, and take your saved passwords to your other computers and your phone, sealed.
title: "Nomad 1.85: Dictation and passwords everywhere"
---

Everything below is in [Nomad 1.85.1](https://github.com/knownasilya/nomad/releases/tag/v1.85.1). Your app updates itself, or you can download it from the release page.

## Dictation for the AI

The AI Sidebar and the phone's AI panel have a microphone. Tap it, say what you want, and your words are typed into the message box as you speak. Tap it again to stop, then edit or send.

<img src="/posts/whats-new-in-1-85/sidebar-dictation.webp" width="400" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The AI Sidebar's message box with spoken words typed in and the microphone button, now a stop button, glowing at its top right." />

Speech is recognized on your own computer or phone, never sent anywhere. The first time, Nomad asks to download the speech model for your language, and you pick the language and manage the models on **nomad://ai/setup** on the computer and in **Settings → Dictation** on the phone.

<img src="/posts/whats-new-in-1-85/phone-dictation.webp" width="300" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's AI panel while listening: the spoken request in the message box and a red stop button where the microphone was." />

## Downloads stay on your page

Downloading a file no longer takes you to the Downloads page. The save prompt opens over the page you're on, and a card at the bottom of the Tab Sidebar shows how each download is going. Click a finished one to open it, or hover it to show it in its folder or add it to your Assets. With the sidebar collapsed or in the top bar layout, a ring button next to the AI button shows the same thing.

<img src="/posts/whats-new-in-1-85/download-card.webp" width="221" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The bottom of the Tab Sidebar: a card with one download in progress and one finished, with buttons to open its folder or add it to Assets." />

**My Library → Downloads** groups your downloads by day, shows when each came in and where it went (a folder, or the Assets of a Space), keeps the list across restarts, and has **Clear all**, which empties the list and never touches a file.

<img src="/posts/whats-new-in-1-85/downloads-page.webp" width="675" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Downloads page in My Library, grouped under Today, Yesterday, Friday and Dec 16, with chips showing each file's folder or Space, and a Clear all button." />

## Your passwords on all your computers

Your saved passwords, passkeys and AI secrets now reach your other computers on their own (turn it off with **Sync passwords, passkeys and secrets with my other computers** in **My Library → Passwords**). They travel sealed with a key only your own computers hold, so nothing else that syncs your Vault can read them, and a Device you remove gets left out: the next computer makes new keys. More in [Sync passwords between your computers](/docs/api/help/sync-passwords-between-computers/).

<img src="/posts/whats-new-in-1-85/passwords-sync.webp" width="615" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="My Library's Passwords page with the sync box ticked, saying it's in step with one other computer, above the saved logins." />

## Your passwords on your phone

The phone can keep your passwords too (only passwords, never passkeys or secrets). Open **My Library → Passwords** on the phone and turn on **Keep my passwords on this phone**. Your computers still save new ones; the phone shows and copies them once you unlock with your fingerprint or screen lock, keeps the screen out of screenshots while one is showing, and clears a copied password from the clipboard after a minute.

<img src="/posts/whats-new-in-1-85/phone-passwords.webp" width="300" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's Passwords screen with Keep my passwords on this phone turned on, synced with two devices, and four saved logins." />

## Download links on the phone

Touch and hold a link on the phone and pick **Download link** to save the file to your Downloads folder, or hold an image and pick **Save image** to put it in Pictures. A page that is a file by itself can be saved from the tab's menu.

<img src="/posts/whats-new-in-1-85/phone-link-menu.webp" width="300" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's link menu over a blog post: Open in new tab, Download link, Copy link address, Copy link text and Share link." />

## Pin This Page Instead

A pinned tab that you've browsed away from has **Pin This Page Instead** in its right-click menu, which makes the page it's on now the pin.

<img src="/posts/whats-new-in-1-85/pin-this-page-instead.webp" width="490" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A pinned tab's right-click menu with Pin This Page Instead under Unpin Tab." />

## Fixes

- **Copy buttons on websites work.** A site's own Copy button (a code snippet, a share link) silently did nothing. It copies now.
- **Sites ask in every Space.** Sites in Spaces other than Personal could get a permission without asking. They ask everywhere now.
- **Notifications open in the right Space.** Clicking a notification, or a link from another app, shows the page in the Space where it's open, switching to it if needed.
- **PDFs show again.** Some PDFs showed only the viewer's toolbar on the computer. They show their pages now.
- **Desktop site on the phone.** Desktop site now lays the page out at a computer's width and zooms out to fit, instead of only changing what the phone says it is.
- **Phone tab grid.** A tab you closed in the tab grid no longer stays drawn over the tab you go back to.
