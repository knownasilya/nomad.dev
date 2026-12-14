---
categories:
  - Announcements
  - Releases
date: "2026-12-14"
description: Your AI can find and read your Assets, the site info popup is tidied up so every tab fits, local models' tool calls run instead of showing up as text, and the assistant's code works on the first try more often.
title: "Nomad 1.71: your AI reads your Assets"
---

Everything below is in [Nomad 1.71](https://github.com/knownasilya/nomad/releases/tag/v1.71.0). Your app updates itself, or you can download it from the release page.

## Your AI reads your Assets

Ask the assistant about a file you keep in Assets, like a `budget.json`, a recipe in Markdown or a CSV export from your bank, and it now finds the file and reads it. Before, it couldn't see Assets at all, so it went looking in your drives instead.

<img src="/posts/whats-new-in-1-71/assets-chat.webp" width="400" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The AI Sidebar answering How much is left in my budget.json in Assets? after listing the Assets and reading budget.json, with a table of six categories and what's left in each" />

It can search your Assets by name, folder, tag or kind, and read any text file (Markdown, CSV, JSON, code, HTML) a part at a time. For other files, like a PDF or a picture, it can read the file's bytes when it needs them. When two folders hold a file with the same name, it tells them apart by folder (`Finance/budget.json`).

Reading Assets is read only: the assistant still can't change, move or delete one, and saves anything new as a new file. Your [AI Jobs](/posts/whats-new-in-1-27/) can read Assets too. Like your Notes, once a chat has read an Asset, sending anything to a site afterwards asks you first.

## A tidier site info popup

The popup you get from the address bar's site button had grown three rows of mixed buttons, and on a drive its tabs ran off the side. It now opens with the site's title and its name, with **Copy URL** and **More (…)** as two small buttons on the right. The tabs show an icon over a short label, so all of them fit: Identity, Permissions, Editors, Online, AI and Forks.

<div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:flex-start">
  <img src="/posts/whats-new-in-1-71/site-info.webp" width="420" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The site info popup for a drive called Budget: its name hyper://budget/ with edit and remove buttons, the AI chat that made it, and six tabs that all fit" />
  <img src="/posts/whats-new-in-1-71/site-info-more.webp" width="420" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The More menu open: Remove from library, Fork drive, Sync with local folder, Version history and Drive properties" />
</div>

**More** holds everything else: adding or removing the drive from your library (no longer one click away from Copy URL), Fork drive, Sync with local folder, Version history, the Objects Inspector when the drive has objects, and Drive properties. **Logged in** is now the top of the Permissions tab. Context menus in the popup and the code editor draw properly again too: they were showing up unstyled and squeezed.

## Local models run their tools

Some local models, like Qwen, write their tool calls as text, and when a runtime such as Ollama or LM Studio didn't turn that text into a real call, the raw `<tool_call>` markup showed up in the answer and nothing ran. Nomad now reads those calls as the answer streams in (Qwen's and Hermes' formats), runs the ones the chat offers through the same checks and permission prompts as any other, and keeps the markup out of what you see. A call the chat doesn't offer, or one inside a code block, stays as text, so nothing runs that wasn't allowed.

## The assistant's code runs on the first try more often

When the assistant runs code, it writes a small module whose main function does the work. Models often left out `export default` and got stuck on the error. A module with a plain `async function main` now just runs, comments above the import are fine, and when a module really is the wrong shape, the error shows what a working one looks like.

## Fixes

- **Import from Arc** no longer copies Arc's Favorites row into every Space: Arc keeps one row per profile, shared by all its Spaces, so it stays in Arc. Your pinned tabs still come in as bookmarks, in the same folders.
