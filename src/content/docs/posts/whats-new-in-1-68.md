---
categories:
  - Announcements
  - Releases
date: "2026-12-12"
description: Family only drives that sync only to your devices and the people in your Space, tables and checklists in the AI Sidebar, a new Spaces card and a faster Recent sites card on the phone, and editor tabs you can tell apart.
title: "Nomad 1.68: Family only drives"
---

Everything below is in [Nomad 1.68](https://github.com/knownasilya/nomad/releases/tag/v1.68.0). Your app updates itself, or you can download it from the release page.

## Family only drives

Until now, anyone who had a drive's link could get a copy of it. A drive's key was the only lock. Now a drive in one of your Spaces can be **Family only**: it syncs to your own devices and [always-on Peers](/docs/api/help/always-on-peer/), and, in a shared Space, to the devices of the people in it. Anyone else who has the link gets nothing.

Turn it on in the site info panel, on the **Online** tab, under **Who can get a copy**.

![Site info's Online tab: Family only is on, "Only your devices and the 3 people in Home can sync it. Its link opens nothing for anyone else.", with Basement NAS keeping it online](/posts/whats-new-in-1-68/family-only-desktop.webp)

Each device proves who it is before it gets a single block: one of yours signs with your Vault, and a member's signs with your Space's library. When someone leaves the Space, their devices stop getting new changes. A Family only drive can't be listed publicly, and it can't make invite links.

On the phone, it's in the drive's menu in **My Library**.

![The phone's drive menu for Family recipes, with "Family only is on" and Keep online on Basement NAS](/posts/whats-new-in-1-68/family-only-phone.webp)

Devices need Nomad 1.68 to sync a Family only drive, and anyone who synced it before you turned it on keeps what they already have.

## Tables and checklists in the AI Sidebar

The AI Sidebar used to know only headings, bullets, code and links, so a table showed up as rows of pipes and a checklist as `[ ]`. It now draws all of GitHub-flavored Markdown: tables (wide ones scroll sideways), task lists, strikethrough, numbered and nested lists, quotes and keys like <kbd>Ctrl</kbd>. The phone's AI panel already did.

![An AI answer comparing three fare plans in a table, with a checklist of three items, numbered steps and a quote](/posts/whats-new-in-1-68/ai-markdown.webp)

HTML in an answer still never runs. A few plain tags such as `<br>` and `<kbd>` are kept, and the rest shows as text.

## On the phone

**A new Spaces card.** Tap the Space button and the card now opens on the Space you're in: its apps, pinned pages and newest drives, ready to open from anywhere. Changing Space sits below it, with a chip per Space, **New** and **Join**. Touch and hold a chip to rename, recolor or delete that Space.

![The Spaces card: You're in Personal, with Notes, Calendar, Assets, Reader, Contacts and My Library, pinned pages, two drives, and Change space with Personal, Work and Family](/posts/whats-new-in-1-68/spaces-card.webp)

**Recent sites opens at once, and you can swipe one away.** Tapping the address bar no longer redraws the whole browser before the card shows, so it slides up right away. Swipe a site sideways, in the card or in the home page's Recent list, to forget it.

![The Recent sites card with a row swiped aside to show a red Remove button](/posts/whats-new-in-1-68/recents-swipe.webp)

## Editor tabs say what's open

Every code editor tab used to be called "Editor". Now each one names the file and the drive, like `index.html · Family recipes · Editor`, so two open editors are easy to tell apart.

![The tab strip with three editor tabs: index.html · Family recipes, notes.md · Trip to Lisbon, and My Private Drive · Editor](/posts/whats-new-in-1-68/editor-tabs.webp)

## For drive app developers

[`nomad.fs`](/docs/api/apis/nomad.fs/) in a drive page on the phone now answers like it does on the desktop. `get(path, 'json')` gives the parsed value instead of the file's text, and `'base64'`, `'hex'` and `'binary'` work too. `readdir` lists the folder's own names (with stats when you ask for them), and a bare path like `/data.json` reads from the page's own drive.
