---
categories:
  - Announcements
  - Releases
date: "2026-12-07"
description: Chat with the people in a shared Space, on your computer and your phone, and ask your own AI in the chat with @Assistant. Also an experimental Linux machine for the drive terminal, durable objects for drive apps, and a smarter code editor.
title: "Nomad 1.58: chat in your shared Spaces"
---

Everything below is in [Nomad 1.58](https://github.com/knownasilya/nomad/releases/tag/v1.58.0). Your app updates itself, or you can download it from the release page.

## Chat in a shared Space

A shared Space now has its own chat. Open **Chat** from the browser menu. Every chat starts with `#general`, and the Space's owners and editors can add more channels, give them a topic, and archive them.

- Messages arrive as they are sent, grouped by person and day, with a **New** line where you stopped reading.
- Reply in a **thread** at the side, add **reactions**, and **@mention** someone to get their attention.
- You see who is online and who is typing.
- **Direct messages** go to a person's Persona, sealed so only the two of you can read them.
- Everyone shows as the Persona their Space uses. People who can only view the Space can still chat.

![Chat in light and dark: the Studio Space with channels general, orders, kiln-schedule and random, five people, messages with reactions and a thread, and a message being typed with an @ suggestion for Eve Santos](/posts/whats-new-in-1-58/chat-channel.webp)

There is no server. The chat is stored on the members' own devices and syncs between them, like the rest of a shared Space.

## Ask your AI with @Assistant

Start a message with **@Assistant** and your own AI answers, privately. The message is never posted. A note under the box says so while you type it.

The AI reads the latest messages in the channel or thread, so you can ask "what's still open before Thursday?" and get an answer about this chat. The answer opens at the side, where you can ask more without the @. Only you can see it.

![Light and dark: an "Only you" card in #general, and on the right the Assistant's private answer listing the two things still open, with Unlock, delete and close buttons](/posts/whats-new-in-1-58/assistant-private.webp)

If the answer helps everyone, tap **Unlock**. Your question and the answer are posted as a thread, and the answer shows as "your AI, shared by" you. Nobody can edit it, and you can delete it.

![Light and dark: the same question, now shared as a thread in #general, with the Assistant's answer marked "your AI, shared by you" and a reaction on it](/posts/whats-new-in-1-58/assistant-shared.webp)

## Chat on your phone, with notifications

The phone has the chat too: open **Chat** from the menu. Read and write in every channel, reply in threads, react (tap to add, hold to see who reacted), and touch and hold a message to reply, copy, edit or delete it. Type `@` to mention someone.

![The phone's #general channel: in light, messages with reactions and "Sam is typing…"; in dark, @ suggestions for Maya Okafor, Sam and Grandma Jo above the message box](/posts/whats-new-in-1-58/phone-chat.webp)

When someone mentions you, or answers in a thread you wrote in, your phone shows a notification. It stays quiet for the channel you are looking at, and when you are using your computer. Tap the notification to open the message. You can turn it off in **Settings → Notifications**.

Starting a chat, making channels and @Assistant stay on the computer for now.

## An experimental Linux machine in the terminal

Nomad can now run real Linux programs in the drive terminal. It is off by default. Turn on **Run Linux programs inside Nomad** in **Settings → Experimental**, which downloads about 20 MB.

![Settings → Experimental in light and dark: the Linux machine section with "Run Linux programs inside Nomad" ticked, "Let it use the internet" not ticked, and the machine ready, using 20.4 MB](/posts/whats-new-in-1-58/linux-settings.webp)

Then open a drive you can edit, press <kbd>~</kbd> for the terminal, and put `linux` before a command:

```
linux ls -la
linux sort -t, -k2 -n data/prices.csv > data/sorted.csv
```

![The drive terminal in light and dark, running linux ls -la, a sort and wc pipeline, and a cat of a missing file that ends with exit code 1](/posts/whats-new-in-1-58/linux-terminal.webp)

It is a small Alpine Linux that runs inside Nomad, with the drive as its folder. It can't see the rest of your computer. It has no internet unless you turn on a second switch, and even then it reaches only public sites. The terminal's AI can run `linux` commands too, and each one waits for your yes. Heavy number work is much slower than on the computer itself. The [terminal docs](/docs/api/advanced/webterm/#linux-commands-experimental) have the details.

## For developers: durable objects in a drive

`nomad.objects` gives a collaborative drive's pages shared state with code around it. Write the object's actions once, in `/objects/<name>.js`. Every call becomes a signed message in the drive, and every Device runs the messages in the same order, so everyone ends up with the same state. Alarms run an action at a time you set, even when no page is open.

```javascript
const orders = nomad.objects.get('orders')
render(await orders.read())
orders.addEventListener('change', async () => render(await orders.read()))
await orders.call('order', { item: 'Bread' })
```

Use one for orders in a shop, a booking sheet or a turn-based game. There is still no server: the drive is the object's storage and its log. Read [the nomad.objects docs](/docs/api/apis/nomad.objects/) to write your first one.

[`nomad.peersockets`](/docs/api/apis/nomad.peersockets/) now works in drive pages on the phone too, on the same rooms as the desktop, so a phone and a computer can talk live in one app.

## A smarter code editor

The drive editor now finds its way around your code.

- **Cmd/Ctrl+click** a file in an `import`, an HTML `src` or `href`, a CSS `@import`, or a Markdown link to open it.
- **Go to definition**, peek and find references work across the drive's files.
- **Quick Open**: press **Cmd/Ctrl+P**, or the new search button, and type part of a file name.
- **Back** and **Forward** take you to where you were before a jump.
- The files panel stays open when you switch files.

![The editor in dark: on the left, Quick Open finding recipes.js after typing "rec"; on the right, a hover on an import path showing the module it opens](/posts/whats-new-in-1-58/editor-navigation.webp)

## Also in 1.58

- **The address bar searches with your Space's search engine.** After you removed an engine in Settings, the address bar could still use it.
- **Back on Android goes to the tab you came from.** A link that opened a new tab showed an empty tab when you pressed back. Now back closes that tab and shows the one you were on.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
