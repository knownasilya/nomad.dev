---
categories:
  - Announcements
  - Releases
date: "2026-12-08"
description: Durable objects now run on your phone, so drive apps like the Bakery template open on Android. And a fix for Devices that never found the others.
title: "Nomad 1.60: durable objects on your phone"
---

Everything below is in [Nomad 1.60](https://github.com/knownasilya/nomad/releases/tag/v1.60.0). Your app updates itself, or you can download it from the release page.

## Durable objects on your phone

[Durable objects](/docs/api/apis/nomad.objects/) came to desktop in 1.58. Until now, a drive app that used them showed "This page needs Nomad" on the phone. Now drive pages on the phone get `nomad.objects` too, so the [Bakery template](/docs/templates/bakery/) and your own object apps open on Android.

![The Bakery template on a phone. Left, in light: a customer's order form, with a sourdough loaf and two croissants picked and two orders below, one waiting and one in the oven. Right, in dark: the staff's kitchen board, with orders waiting, in the oven and ready](/posts/whats-new-in-1-60/bakery-phone.webp)

The phone runs the same code as desktop, with the same QuickJS engine, so every Device reaches the same state from the same messages.

- **A phone that writes the drive** places its own calls and takes calls from visitors, like a computer does.
- **A phone that doesn't write it**, such as a customer's, reads the object's state and sends each call to a Device that writes the drive. One of those must be online to take the call.
- The phone runs an object only while Nomad is open there. Leave alarms to a computer that writes the drive: it keeps its objects running with no page open.

Changes show at once in every tab that has the drive open.

## A fix: Devices that never found each other

If a Device opened an object after it had already connected to another Device with that drive, the two never paired for that object. Calls then failed with "No one who writes this drive is online", even when one was. This affected computers too. Now the object pairs on every connection, whenever you open it.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
