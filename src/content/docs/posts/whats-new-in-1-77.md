---
categories:
  - Announcements
  - Releases
date: "2026-12-16"
description: You can now have several Linux machines, each with its own disk, size and internet, and every Space can pick its own. On the phone, a sheet closes when you drag it down from anywhere, and the hosting notification opens the drives your phone hosts.
title: "Nomad 1.77: several Linux machines"
---

Everything below is in [Nomad 1.77](https://github.com/knownasilya/nomad/releases/tag/v1.77.0). Your app updates itself, or you can download it from the release page.

## Several Linux machines

The [Linux machine](/docs/api/advanced/webterm/#linux-commands-experimental) is still an experiment you turn on in **Settings → Experimental**, but you are no longer limited to one. You can have up to eight, each with its own name, disk, size and internet switch. What you install in one stays in that one, so a `build` machine full of compilers and a `sandbox` with no internet don't get in each other's way.

<img src="/posts/whats-new-in-1-77/machines.webp" width="700" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Settings → Experimental with three Linux machines: main, the default and ready; build, running one command and two containers, opened to show its internet switch, its memory, processors and disk, usage graphs, a published port and its Stop, Rename, Make default, Reset and Delete buttons; and sandbox, with no internet." />

- **Make one with New machine.** Give it a one-word name, its memory, processors and disk, and say whether it may use the internet. Open a machine to change its size, see what it uses, **Rename** it, **Make default**, **Reset** it or **Delete** it. The first one is still called `main`, and it can be reset but not deleted.
- **Pick one per line in the terminal.** `linux` runs on the default machine. `linux @build make` runs that one line on `build`, and `linux @build` on its own switches the terminal to `build` until you close it. `linux` with nothing after it lists your machines.
- **They share your computer fairly.** Running machines share half of your computer's memory. When one starts and there isn't room, Nomad stops the machines that have been idle longest, and tells you which ones are busy if it can't.

## Each Space can pick its own machine

**My Library → Space** has a new **Linux machine** card. The terminal and your AI in that Space use the machine you pick there whenever they don't name another, so your work Space can build on `build` while your Personal Space stays on `main`.

<img src="/posts/whats-new-in-1-77/space-machine.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="My Library → Space for the Personal Space. Next to the Browsing here card, a Linux machine card says the drive terminal and your AI use this machine in this Space unless they name another, with build picked and a link to the machines in Settings." />

Your AI sees your machines too. It can name one when it runs a command or asks for a bigger machine, and when you have more than one, every prompt says which machine the command would run on. Allowing "commands like this" holds for that machine only. Your AI can't make, rename or delete machines; only Settings can.

The [terminal docs](/docs/api/advanced/webterm/#several-machines) have the details.

## On the phone

- **Drag a sheet down from anywhere to close it.** The Recent sites card and every other sheet on the phone used to close only when you dragged its thin handle. Now a drag down anywhere on the sheet closes it once its list is scrolled to the top, a short flick is enough, and the sheet slides away at your finger's speed. A list you've scrolled down still scrolls back up first.
- **The hosting notification opens your hosted drives.** When your phone hosts drives for your peers, Android shows a notification saying how many drives it hosts. A tap on it now opens a **Hosting** screen that lists each drive with how far its copy got and how many peers it reaches. Tap a drive to open it, **Stop** to stop hosting it, or **Stop hosting all drives**. The daily data limit is on the same screen, and the notification has its own **Stop hosting** button.

<img src="/posts/whats-new-in-1-77/hosting.webp" width="360" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The phone's Hosting screen: four drives this phone hosts, such as Family recipes, fully copied with 2 peers connected, and Neighborhood zine, still copying, each with a Stop button; then Stop hosting all drives, and a daily data limit of 500 MB with 38.4 MB used today." />

## Fixed

- A Job whose card you took off the home page no longer fails on every run. Taking the card off also takes away the Job's right to keep one, and a Job that still tried to draw its card was refused and notified your phone each time. Now that step is skipped quietly and the rest of the run goes on.
