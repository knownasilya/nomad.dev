---
categories:
  - Announcements
  - Releases
date: "2026-12-15"
description: The VS Code editor gets Preview Beside, your site in a pane next to the code that reloads when you save, like the classic editor's two panes.
title: "Nomad 1.74: preview your site beside the VS Code editor"
---

Everything below is in [Nomad 1.74](https://github.com/knownasilya/nomad/releases/tag/v1.74.0). Your app updates itself, or you can download it from the release page.

## Preview Beside

The VS Code workbench you can try as your drive editor (Settings → Experimental, [new in 1.73](/posts/whats-new-in-1-73/)) now shows your site next to your code, as the classic editor's two panes do. Click the **Preview Beside** icon at the top right of the editor, or pick it from the explorer's right-click menu or the command palette, and the drive's site opens in a pane attached to the editor.

<img src="/posts/whats-new-in-1-74/preview-beside.webp" width="760" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The VS Code editor with a Recipe site drive: recipes/apple-cake.md is open in the editor, and the site's Recipes page with links to apple-cake and lemon-bars shows in a pane beside it." />

- A page, Markdown file or picture shows as itself. A script or stylesheet shows the page that's already beside the editor, or the drive's home page.
- **Save, and the pane reloads.** In Draft Mode it shows your Draft, so you see the change before you publish it.
- **Follow a link in the pane, and its file opens in the editor.** Saving never switches the file you're on.

## Fixed

- The VS Code editor's tab keeps Nomad's title (the file, the drive, then Editor) instead of VS Code's own after every change.
