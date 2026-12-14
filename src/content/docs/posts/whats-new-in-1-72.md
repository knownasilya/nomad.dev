---
categories:
  - Announcements
  - Releases
date: "2026-12-14"
description: Your AI can now change your Assets in place, rename them, move them between folders, tag them and remove them, and it asks you first.
title: "Nomad 1.72: your AI tidies your Assets"
---

Everything below is in [Nomad 1.72](https://github.com/knownasilya/nomad/releases/tag/v1.72.0). Your app updates itself, or you can download it from the release page.

## Your AI changes your Assets

In [1.71](/posts/whats-new-in-1-71/) the assistant learned to find and read the files you keep in Assets. It still couldn't change one: ask it to add $50 to groceries in your `budget.json` and it saved a second copy next to the first. Now it changes the file itself. The file keeps its place, its links from your Notes and the AI chat that made it.

It can also rename a file, move it to another folder, add or take off tags and change its caption. So "put all my receipts from November in Finance/Receipts and tag them taxes" is one request.

The first change in a chat asks you once:

<img src="/posts/whats-new-in-1-72/edit-prompt.webp" width="400" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A prompt titled Adding $50 to groceries in budget.json, asking to let the AI assistant change files in your Assets: their content, names, folders and tags. Block or Allow." />

With [Auto mode](/posts/whats-new-in-1-69/) on, it doesn't ask for this, the same as for your Notes.

## Removing files always asks

The assistant can remove files from Assets too, but it asks every time, and the prompt lists each file by name. Auto mode never answers it for you.

<div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:flex-start">
  <img src="/posts/whats-new-in-1-72/remove-prompt.webp" width="400" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="A prompt titled Clearing out the old drafts you asked about: Remove these 3 files from your Assets: Writing/draft-1.md, Writing/draft-2.md, Writing/old outline.md. This can't be undone. Block or Allow." />
  <img src="/posts/whats-new-in-1-72/phone-remove-prompt.webp" width="300" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The same question on the phone: Allow AI to remove files? with the three file names, Deny and Allow." />
</div>

Your phone's AI panel shows both questions when the assistant runs on your computer.

In a shared Space, the assistant follows the same rule as the Assets page: only the person who added a file, or the Space's owner, can replace its content or remove it. Anything else, like renaming or tagging, is open to everyone who can edit the Space.

## AI Jobs can keep your Assets up to date

A Job can now save and change Assets if you tick **Save and change files in my Assets** under **What it can change**, in My Library → Jobs. A Job that files each new receipt into a folder by month, or updates a running total in a CSV file, now works on its own. A Job never removes files.
