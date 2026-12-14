---
categories:
  - Announcements
  - Releases
date: "2026-12-14"
description: Nomad saves and fills your passwords, you choose who edits each app in a shared Space (with changes sent for approval), your AI keeps code as packages, docker and docker compose run in the Linux machine, swipe to go back and forward, a code editor on the phone, and a tidier My Library.
title: "Nomad 1.70: saved passwords, and who edits each app"
---

Everything below is in [Nomad 1.70](https://github.com/knownasilya/nomad/releases/tag/v1.70.0). Your app updates itself, or you can download it from the release page.

## Saved passwords

When you sign in to a site, Nomad now offers to save the password, and asks to update it when it changes. Right-click a password or username field to fill a saved login, or to suggest a strong password that follows the field's own rules (length, allowed characters, `passwordrules`).

![The Save password? prompt for news.ycombinator.com with the username filled in, Not now, Save, and Never for this site](/posts/whats-new-in-1-70/save-password.webp)

Passwords stay on this computer, encrypted with its keychain, like your passkeys. They don't sync to your other devices. **My Library → Passwords** lists them, shows or copies one, deletes them, and lists the sites you said never to. No page, AI chat or Job can read one.

## Choose who edits each app in a shared Space

In a shared Space, every drive now has its own level for the people who can edit the Space: **Can edit**, **Edits need approval**, or **Can view**. Set it for everyone, then make exceptions for one person. Owners always edit, and people who can only view the Space only view its apps. It's in **My Library → Sharing**, under Who edits each app.

![Who edits each app: Chores can be edited, Family recipes needs approval with Bo allowed to edit, and Holiday site is view only](/posts/whats-new-in-1-70/who-edits.webp)

When an app needs approval, editing it works as usual, but in Draft Mode: **Publish** sends your changes for approval instead of putting them live. Anyone who can edit that app sees each changed file on the Sharing page and in the home page's Needs you, and publishes or declines with a note. If they decline, you can reopen your changes as a Draft and try again.

![Changes waiting for approval: Ana sent changes to Family recipes, with the new recipe file shown, and Decline and Publish buttons. Below it, a change Bo declined with Reopen as Draft](/posts/whats-new-in-1-70/approval.webp)

## Files that skip the Draft

Draft Mode holds your edits back until you publish, but some files shouldn't wait: a scores file a game writes, a comments folder. A collaborative drive can now mark files and folders that always save live, even in Draft Mode. Right-click one in the editor's files panel to set it, and it shows a **Saves live** badge. The list syncs to all your devices.

## Your AI keeps code as packages

When the assistant writes code worth keeping, like a few functions for your GitHub issues or your blog's posts, it can now save it as a **package** (it asks first). Later chats and Jobs import it by name, `import { openIssues } from 'nomad:@me/github'`, instead of writing it out again. A package can only do what the chat running it can, so every action still asks you the usual way. They're on the new **Packages** page of nomad://ai, and they sync to your linked devices.

![The AI page's Packages: a github package by the assistant, with the import line, the secrets it uses, and its code](/posts/whats-new-in-1-70/packages.webp)

A secret can let a package use it in Jobs: **My Library → Secrets** lists the packages that use each one, and the permission holds only for the code you allowed. Every chat with your own assistant also knows which Persona you use in the Space you're in.

## Docker in the Linux machine

`docker` and `docker compose` now work in the experimental Linux machine, with no Docker daemon. Put a `compose.yaml` in your drive and run it from the drive terminal:

```sh
linux docker compose up -d
linux wget -qO- http://host.docker.internal:8080
linux docker compose down
```

Each container runs as its own small virtual machine beside the Linux machine. A published port never takes one your computer is already using: it gets a free port that only your computer can reach, and Settings lists each one with a link. Pulls and container traffic follow the machine's internet switch. The [terminal docs](/docs/api/advanced/webterm/#docker-and-compose) cover what works so far.

## Swipe to go back and forward

On a Mac touchpad, swipe sideways with two fingers across a page to go back or forward, with an arrow at the side as you swipe. On the phone, swipe sideways across a web or drive page. Pages that scroll sideways themselves keep the gesture. You can turn it off on the phone in **Settings → Browser**.

## A tidier My Library, with a page for your Space

My Library's sidebar is now grouped: This Space, People, Automation, Passwords and keys, and Activity. It starts with a new **Space** page: the Space's name and color, its Persona, its own search engine, new tab page and zoom, its home page and how it's shared.

![My Library's new Space page: name and color, Persona, Browsing here, Home page, Sharing, and In this Space](/posts/whats-new-in-1-70/space-page.webp)

## AI picks

- **A drive's own AI model.** Site info has an AI tab for drives, where you pick which of your computer's AI runtimes and models the drive's own pages use when they call [`nomad.ai.chat()`](/docs/api/apis/nomad.ai/).
- **Each runtime keeps its model.** Switching runtimes on the AI page brings back the model you last used with that runtime, so a Claude model no longer follows you onto Ollama.
- **Pick a model from the phone.** The phone's AI panel has a model button that lists each of your computers' runtimes and models.
- **See which tab the chat sees.** A thin row under the AI Sidebar's header names the tab the assistant works with. The header also has a button for AI settings.
- **AI Sites shows names.** nomad://ai/sites shows each site's name and address, and opens it.
- **Memory and skills on its own.** The assistant now saves lasting facts you mention without being asked, and offers to keep a task as a skill when you explain how you want it done.

## On the phone

A real code editor for your drives: syntax colors, line numbers, folding, completion, undo and find and replace, with buttons above the keyboard for Tab, comments and line wrap. It follows Draft Mode, and the menu's **Edit this page** opens the page's own file. The pen nib in the address bar now opens the Draft's sheet, where you can preview, publish or discard.

<div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:flex-start">
  <img src="/posts/whats-new-in-1-70/phone-editor.webp" width="260" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's code editor showing a blog's index.html with syntax colors and line numbers" />
  <img src="/posts/whats-new-in-1-70/phone-recents.webp" width="260" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The recent sites card starting with the tab's page, with Copy link, Share and Edit buttons" />
  <img src="/posts/whats-new-in-1-70/phone-more.webp" width="260" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="My Library's More tab on the phone: Personas, Contacts, AI Jobs, Downloads, Devices and Settings" />
</div>

The card the address bar opens now starts with the page you're on, with Copy link, Share and Edit. The side menu lists just the apps, with Personas, Contacts, Jobs, Downloads, Devices and Settings on My Library's More tab. Messages like "Link copied" can be tapped or swiped away. Pull to reload needs a slightly longer pull, so it doesn't fire while you scroll.

## Fixes

- Pictures can be added while the assistant is still answering.
- The phone keeps the AI connected after you switch to another app, doesn't flash white when you switch tabs from the tab grid, and erasing one character in the address no longer selects all of it.
- Prompts stay on top of a page that leaves fullscreen, the mouse's back button stays in a fullscreen game, and answering a pointer lock prompt gives focus back to the page.
