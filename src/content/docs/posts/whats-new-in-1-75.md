---
categories:
  - Announcements
  - Releases
date: "2026-12-15"
description: The VS Code editor now opens your site beside your code on its own, and it knows Nomad's APIs, with completions, hover and Go to Definition for nomad.* and the walled.garden schemas.
title: "Nomad 1.75: Nomad's types in the VS Code editor"
---

Everything below is in [Nomad 1.75](https://github.com/knownasilya/nomad/releases/tag/v1.75.0). Your app updates itself, or you can download it from the release page.

## The VS Code editor knows Nomad's APIs

The VS Code workbench you can try as your drive editor (Settings → Experimental, [new in 1.73](/posts/whats-new-in-1-73/)) now has Nomad's types, as the classic editor does. Type `nomad.fs.` or `drive.` in a `.js` or `.ts` file and you get the real methods, with their parameters and what they return.

<img src="/posts/whats-new-in-1-75/types-and-preview.webp" width="760" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The VS Code editor with a Recipe site drive: site.js is open, and typing drive. lists Nomad's drive methods (approveRequest, beginDraft, configure, copy, createInvite and more). The site's Recipes page shows in a pane beside the editor." />

- **Completions, hover and Go to Definition** for `nomad.*` and the `WalledGarden.*` types. Go to Definition opens the types themselves, a read-only file at `/types/nomad.d.ts` that sits beside your drive and is never written into it.
- **`index.json` and other `.json` files** get the walled.garden schema: completions for the fields, and a description when you hover one.
- **Imports between your drive's files resolve.** The editor now knows every file in the drive, not only the ones you have open.

## Preview opens with the editor

[Preview Beside](/posts/whats-new-in-1-74/), your site in a pane next to the code, now opens as the editor opens, the way the classic editor's two panes always did. It doesn't open a second one when you opened the editor beside a page with Ctrl/Cmd+E. To turn it off, set **`nomad.preview.openOnStart`** in the editor's Settings (Nomad section).

## Types and docs caught up with the API

Nomad's types, its built-in AI's guide and these docs now cover the same `nomad.*` surface, and a check in Nomad's tests keeps them that way: it fails when a method a page can call is missing from the types or the AI's guide.

- New in the types: the drive handle's `symlink`, the `experimental` global (`globalFetch`, `capturePage`), and `index.json`'s `crossOriginIsolated`, `indexable`, `topics`, `keywords` and `widgets` fields.
- The AI's guide now names every method a page gets, so it stops guessing at the smaller APIs.
- The API pages gained the methods they never covered: [`nomad.contacts`](/docs/api/apis/nomad.contacts/) `requestAddContact` and `remove`, [`nomad.terminal`](/docs/api/apis/nomad.terminal/) `getCommands`, [`nomad.ai`](/docs/api/apis/nomad.ai/) `modelInfo` and `testConnection`, and more of [`nomad.fs`](/docs/api/apis/nomad.fs/).
