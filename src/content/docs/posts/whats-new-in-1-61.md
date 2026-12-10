---
categories:
  - Announcements
  - Releases
date: "2026-12-09"
description: Your own AI can now run commands in Nomad's experimental Linux machine, from the AI sidebar, a Space's chat, your phone and programs on your computer. Every command waits for your yes.
title: "Nomad 1.61: your AI can use the Linux machine"
---

Everything below is in [Nomad 1.61](https://github.com/knownasilya/nomad/releases/tag/v1.61.0). Your app updates itself, or you can download it from the release page.

## Your AI can run Linux commands

[Nomad 1.58](/posts/whats-new-in-1-58/#an-experimental-linux-machine-in-the-terminal) added an experimental Linux machine: a small Alpine Linux that runs inside Nomad. Until now, only the drive terminal could use it. Now your own AI can run commands in it from more places:

- the AI sidebar
- the @Assistant in a shared Space's chat
- your phone's AI panel, which runs the command on your computer's machine
- other programs on your computer that use Nomad's AI tools

So you can ask "how many rows are in prices.csv?" or "turn my notes into HTML with pandoc", and the AI runs a real program to find out or do it.

It is still experimental and off by default. Turn on **Run Linux programs inside Nomad** in **Settings → Experimental** first.

## Every command asks you first

The AI never runs a command on its own. It shows you the whole line, the drive it works in, and whether it can change files there. In a sidebar or phone chat you can tick a box to allow its Linux commands for the rest of that chat.

![The prompt in light and dark: the AI assistant wants to run a python3 line in your Linux machine, in the drive Grocery prices, read-only. Below it, a box to allow Linux commands for the rest of this chat, and Block and Allow buttons](/posts/whats-new-in-1-61/linux-prompt.webp)

- **No drive unless it names one.** The machine sees a drive only when the AI asks for it, and that drive is read-only unless the AI asks to change files. Changing files also asks to edit that drive, and only works on drives you can edit.
- **Drafts stay safe.** A drive whose changes stage in a Draft stays read-only, because the machine writes live.
- **Private data and the internet.** If the machine can reach the internet and the chat has read your private data, such as Notes or a drive's files, every command asks again. The prompt warns you that the command could send that data anywhere, and the box to allow the rest of the chat goes away.

![The prompt in light and dark for a curl command that posts a journal file to a website, with a yellow warning: the machine can reach the internet, and the assistant has read your private data in this chat, so this command could send some of it anywhere](/posts/whats-new-in-1-61/linux-prompt-private.webp)

On the phone, the same question comes as a sheet. The command runs on your computer, so the computer must be online with the Linux machine turned on.

![The phone's AI panel in light and dark, with a sheet that asks: Allow AI to run a Linux command? The AI on your other device wants to run a python3 line in that computer's Linux machine, in the drive Grocery prices, read-only. Deny and Allow buttons](/posts/whats-new-in-1-61/linux-prompt-phone.webp)

Pages that use `nomad.ai.chat()` and AI Jobs don't get Linux commands. For developers, the tool is [`runLinux`](/docs/api/apis/nomad.ai/#tools-for-the-users-own-assistant), and the [terminal docs](/docs/api/advanced/webterm/#linux-commands-experimental) describe the machine.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
