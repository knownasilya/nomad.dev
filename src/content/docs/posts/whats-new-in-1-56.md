---
categories:
  - Announcements
  - Releases
date: "2026-12-06"
description: On Android, a tap on the address bar opens your recent sites ready to type, switching tabs no longer reloads the page, and your tabs stay open through an update.
title: "Nomad 1.56: recent sites at a tap, and tabs that stay loaded"
---

Everything below is in [Nomad 1.56](https://github.com/knownasilya/nomad/releases/tag/v1.56.0). Your app updates itself, or you can download it from the release page.

This release carries on from [1.55](/posts/whats-new-in-1-55/) and makes the Android browser smoother to use every day.

## Tap the address bar for your recent sites

On the phone, a tap on the address bar now opens **Recent sites** with the keyboard up. The page's address is already selected, so what you type replaces it.

![Recent sites in light and dark, open over a blog post: the page's address selected in the field, a blue Go button beside it, and a list of recent sites under it](/posts/whats-new-in-1-56/recent-sites.webp)

- Type to filter your recent sites, and tap one to open it.
- Tap **Go**, or the keyboard's Go key, to open what you typed: an address, one of your names, or a search.
- A new tab opens the same card, from a long press on the tab count or from the home screen widget.
- Back closes the card.

![Recent sites in light and dark with "wiki" typed in the field, and the list filtered to one site, Wildflower - Wikipedia](/posts/whats-new-in-1-56/recent-sites-typed.webp)

## Switching tabs keeps the page

Until now, the phone kept only the tab on screen loaded. Go to another tab and come back, and the page loaded again. You lost your place, what you typed in a form, and the video you were watching.

Now the tab on screen and the three tabs you used just before it stay loaded. Switch between them and each page is just as you left it. A tab further back loads again when you open it, as before.

## Your tabs stay open through an update

1.55 started to keep your tabs when Android closes the app. An update from inside the app could still close it before the tabs were saved. Now Nomad saves your tabs as the update downloads, so they are all there when the new version opens.

## Also in 1.56

In the phone's Spaces card, the Space you are in no longer shows a check mark. Its row is already highlighted, with its name in color.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
