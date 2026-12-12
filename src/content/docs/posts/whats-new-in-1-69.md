---
categories:
  - Announcements
  - Releases
date: "2026-12-12"
description: Auto mode lets your AI assistant get on with things that stay on your devices, every prompt now says what the assistant is doing, pictures in the AI Sidebar, tabs that are easier to close, and pull to reload on the phone.
title: "Nomad 1.69: Auto mode for your AI assistant"
---

Everything below is in [Nomad 1.69](https://github.com/knownasilya/nomad/releases/tag/v1.69.0). Your app updates itself, or you can download it from the release page.

## Auto mode

Until now, the assistant stopped to ask before reading your Notes or writing to your own drives, even when that was the whole job you gave it. Now the AI Sidebar and the phone's AI panel have an **Auto** switch next to the message box (the lightning bolt). Turn it on and the assistant gets on with anything that stays on your own devices: your Notes, Reader, calendar, contacts, Assets, home page and memories, files in your drives, a new drive, clicks and typing on the page in your tab, and Linux commands while the Linux machine has no internet.

![The AI Sidebar with Auto on: "Done. I read your Note Lisbon, December, wrote the post and added it to your blog: A week in Lisbon. Nothing left your computer, so I didn't need to ask."](/posts/whats-new-in-1-69/auto-sidebar.webp)

It still asks before anything that could carry your data off your devices or that would outlast the chat: sending a request to a site you didn't name after the chat read something private, using one of your secrets, a click that buys, sends, posts or deletes, a Linux command while the machine can reach the internet, a Job, and a Mod. A "no" you kept for a site still holds. Auto mode remembers nothing: each yes it gives covers only that one step.

On the phone, the switch is the **Auto** chip under the message box.

![The phone's AI panel with the Auto chip lit beside the send button](/posts/whats-new-in-1-69/auto-phone.webp)

## Every prompt says what the assistant is doing

When the assistant does need your OK, the prompt now starts with a line in its own words about what it's in the middle of, so "send a request to api.open-meteo.com" comes with "Checking tomorrow's weather in Lisbon for your packing list". The same line shows in the chat's steps. This works on the desktop and the phone, with or without auto mode.

![A prompt headed "Checking tomorrow's weather in Lisbon for your packing list", asking to send a request to api.open-meteo.com, with Block and Allow](/posts/whats-new-in-1-69/doing-prompt.webp)

And a Linux command that only reads, like `ls`, `cat`, `grep` or `git status`, no longer asks at all, in the AI's chats or the drive terminal. It sees its drive read-only.

## Pictures in the AI Sidebar

You can now give the AI Sidebar pictures: press the picture button, paste one, or drop it anywhere on the sidebar. Up to four go with a message, they show in the chat, and they're kept when you come back to it. The phone's AI panel already took photos.

![The AI Sidebar: a photo of a plant with "What plant is this, and is it getting enough light?" and the answer, and a chart and a receipt waiting in the message box](/posts/whats-new-in-1-69/sidebar-pictures.webp)

If the model you picked can't see pictures, the sidebar says so before you send, and offers to turn on Vision when it can't tell. The model gets a short note in place of the picture instead of failing.

## Tabs that are easier to close

The close button on a sidebar tab was a small target that only showed on hover, and a hand that moved a little while clicking started dragging the tab instead. Now it's bigger, shows on the current tab too, and takes clicks across the whole height of the row. A press on it never starts a drag. Clicking twice while a page asks "Leave site?" no longer closes the next tab as well. The current tab also has a new look: a lifted card with a short blue marker.

![The tab sidebar: the current tab "Pull requests · nomad" as a white card with a blue marker and a close button, and a close button on the hovered tab below it](/posts/whats-new-in-1-69/sidebar-tabs.webp)

## Pull down to reload on the phone

Pull a web page or a drive page down from its top and let go to reload it, like in Chrome. It stays out of the way of pages that use the gesture themselves. List screens refresh the same way: Home, Reader (fetches every feed), Notes, Calendar, Jobs, Messages, Assets and the file explorer.

![A blog post on the phone with the reload circle pulled down over its title](/posts/whats-new-in-1-69/pull-to-refresh.webp)

## For drive app developers

A page's own [`nomad.ai.chat()`](/docs/api/apis/nomad.ai/) never runs in auto mode. The [auto mode](/docs/api/apis/nomad.ai/#auto-mode) section of the docs lists what it skips and what still asks.
