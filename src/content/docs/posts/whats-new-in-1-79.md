---
categories:
  - Announcements
  - Releases
date: "2026-12-22"
description: Your AI assistant can suggest a Job or a secret as a card you click to accept, and a Job can post each run in the chat it was made in. The sidebar switches between tabs, bookmarks, other Devices' tabs, history, downloads and drives, with one search field for all of them. Arc imports bring your saved passwords and go into any Space.
title: "Nomad 1.79: your AI suggests Jobs, and a sidebar with six views"
---

Everything below is in [Nomad 1.79](https://github.com/knownasilya/nomad/releases/tag/v1.79.0), together with what came in [1.78](https://github.com/knownasilya/nomad/releases/tag/v1.78.0) earlier the same day. Your app updates itself, or you can download it from the release page.

## Your AI suggests Jobs and secrets

When you ask the AI Sidebar for something you do again and again, the assistant can now answer with a **suggested Job**: a card under its answer with the Job's name, its schedule, what it may read and change, which secrets it may use, and the prompt it runs each time. Nothing is saved until you click **Create Job**, and that click is your yes to everything the card shows. **Not now** leaves it.

When the work needs an API key you don't have yet, the assistant can suggest a **secret** the same way: the card names the key, the site it is sent to and where in the request it goes. **Add secret…** opens My Library → Secrets with all of that filled in, and you paste the key there. The assistant never sees it.

<img src="/posts/whats-new-in-1-79/suggest.webp" width="400" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The AI Sidebar. Asked which pull requests wait on a review every morning, the assistant says it needs a GitHub token, and shows two cards: a suggested Job, Morning PR digest, on weekdays at 08:00, only reading, allowed to use the secret GITHUB_TOKEN and posting each run in this chat, with Create Job and Not now; and a suggested secret, GITHUB_TOKEN, sent only to api.github.com as the Authorization header, with Add secret, Get a key and Not now." />

## Jobs post each run in a chat

A Job can now post each run's answer where you'll read it:

- **In the AI chat it was made in.** A suggested Job whose card says "Posts each run in this chat" does that, and so does a Job the assistant saves from the chat when you ask. Each run shows in the chat with the Job's name and time, and you can answer it like any other message.
- **In a channel of a shared Space's chat**, as your own message marked as your Job's. Only you pick the channel, in My Library → Jobs, or by clicking **Create Job** on a card that names the channel you asked for.

A Job that posts sends a failed run once, not again until it works, and with "notify when it has news" posts only the runs that had something to say. One-time Jobs also take seconds now ("in 45 seconds").

<img src="/posts/whats-new-in-1-79/posted.webp" width="400" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The same chat later: the Job card says Created with Open in My Library, the secret card says Saved in Secrets, and below them Morning PR digest posted at Tue 1:00 PM that 3 pull requests wait on your review, listed by number. The user has answered it, asking whether #358 is a big change." />

The [`nomad.ai` docs](/docs/api/apis/nomad.ai/#ai-jobs-that-post-in-a-chat) have the details.

## A sidebar with six views

A row of buttons under the pinned pages picks what the sidebar shows:

- **Tabs**, as it always did.
- **Bookmarks** of this Space, folder by folder.
- **Other Devices**: the tabs open on your other computers and your phone, by Device and Space.
- **History**: where you've been lately.
- **Downloads**, with the ones still going.
- **Drives** of this Space. Opening one shows its folder in the explorer.

Nomad remembers the view you picked.

<img src="/posts/whats-new-in-1-79/sidebar-views.webp" width="320" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The top of the sidebar: five pinned page tiles, then a row of six view buttons (tabs, bookmarks, other Devices, history, downloads, drives) with tabs picked, then New tab and the open tabs." />

## One search field for every view

A search field under those buttons narrows whatever the sidebar shows: tabs and pinned pages (closed groups open while you search), bookmarks in every folder, other Devices' tabs, history (searching all of it, not only the recent visits), downloads and drives. It matches every word you type, in any order, ignoring case and accents, like Notes and Reader. **Enter** opens the first match and **Escape** clears the field.

<img src="/posts/whats-new-in-1-79/sidebar-search.webp" width="320" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The sidebar's tabs view with github typed in the search field: one pinned tile, the Nomad work group open with Pull requests and Issues, and the electron/electron tab; every other tab is hidden." />

## Switch back to your last Space

**Ctrl+Shift+S** (**Cmd+Shift+S** on a Mac) takes you to the Space you were in before this one. Press it again to go back. Each window remembers its own Spaces, however you switched: the Spaces menu, Ctrl/Cmd+1–9, My Library, or a rule that opens a site in its Space.

## Moving from Arc

**My Library → Import** brings in more from Arc:

- **Your saved passwords.** On a Mac, Nomad reads the passwords Arc saved in every profile and shows how many there are before opening any. **Import passwords** asks your keychain for Arc's key once and brings them in, along with the sites you told Arc never to save. A passwords file exported from Chrome, Arc, Safari, Firefox or Bitwarden works too, and Nomad offers to move that plain-text file to the Trash afterwards. A password Nomad already has for the same site and username stays as it is unless you tick **Replace**. They stay on this computer, encrypted with its keychain, in My Library → Passwords.

<img src="/posts/whats-new-in-1-79/arc-passwords.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The Passwords section of My Library → Import: Saved in Arc, 235 passwords for 212 sites, with 228 added, 4 already in Nomad, 3 kept as Nomad had them and 22 Never sites added; and Chrome Passwords.csv, 23 added, with a warning that the file has passwords in plain text and a Move to Trash button. Below, a box to replace passwords Nomad already has." />

- **Any Arc Space into any Space.** Each Arc Space now has an **Into** picker: the Nomad Space with its name, as before, a new Space, or any Space you can edit. **Put all into…** sets every row at once. When an Arc Space goes into a Space with another name, its bookmarks go in a folder named after it, unless you untick that box.

<img src="/posts/whats-new-in-1-79/arc-into-space.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="My Library → Import with four Arc Spaces. Work goes into Work, Personal into Personal, Side projects into Work, and Reading into a new Space called Reading. A Put all into menu sits above them, and a ticked box keeps an Arc Space's bookmarks in a folder named after it when the Space has another name." />

## For developers: WebMCP follows the current draft

[WebMCP](/docs/api/developers/webmcp/) page tools now follow the current draft of the standard, which moved `modelContext` from `navigator` to `document`. Register tools with `document.modelContext.registerTool()`. Pages written for the old draft keep working: `navigator.modelContext` is the same object, without the console warning it used to print on every read. When a tool throws, the assistant now sees your error's own message instead of a bare "OperationError", and tools declared on forms work too.

## Fixed

- A link another app opens in Nomad, when Nomad is your default browser, now shows its tab in a window brought to the front. Before, the tab opened in the background. A link that starts Nomad also no longer loses the tabs from your last session.
- On the phone, the tab count opens the tab grid again. It could stop responding while everything else on the screen kept working.
