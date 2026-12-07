---
categories:
  - Announcements
  - Releases
date: "2026-12-07"
description: Log in to sites with a Persona on your phone, and see each tab's title and icon before it loads. Also fixes for pinning tabs and for seeking in videos on older drives.
title: "Nomad 1.57: log in with a Persona on your phone"
---

Everything below is in [Nomad 1.57](https://github.com/knownasilya/nomad/releases/tag/v1.57.0). Your app updates itself, or you can download it from the release page.

## Log in with a Persona on your phone

A Persona is one of your identities: a name and picture you show to sites. Until now, you could log in to a site with a Persona only on your computer. On the phone, a site that asked got an error, so it looked like your Personas hadn't reached the phone.

Now the phone asks the same way your computer does. When a site or a drive asks you to log in, a sheet shows who is asking, which Persona it will see, and what it wants: your name and picture, your email, or the right to change files in your profile drive. Tick only what you want to give, then tap **Log in**. **Don't allow** sits next to it, the same size.

![The phone's "Log in with a Persona" sheet in light and dark: gardenforum.example on a secure connection will see you as Ada Lovelace, with boxes for name and picture and for email, and Don't allow and Log in buttons](/posts/whats-new-in-1-57/persona-login.webp)

Tap **Change** to log in as another of your Personas, or make a new one right there. A Persona whose profile drive someone else can write to can't log in, and the sheet says why.

![The same sheet for a drive, Neighbourhood Forum, with three Personas to choose from. The third is greyed out because its profile drive has a writer that isn't one of your devices](/posts/whats-new-in-1-57/persona-choose.webp)

Your computer and your phone share the same logins. A site you logged in to on the computer is already logged in on the phone, in the same Space. Log out on one, and you are logged out on both.

## Tabs show their title and icon before they load

Nomad opens only the tab you are on when it starts, and loads the others when you open them. Those waiting tabs now look like their pages.

- The top bar shows each tab's own icon, not a blank page.
- A tab saved while its page was loading now shows the page's last title, not its address.
- A tab you open keeps its title while the page loads, instead of showing its address until the page is ready.
- A tab you reopen after closing it, or a new tab on a page you visited before, shows that page's title at once.

![The top bar in dark mode, before and after, with tabs that haven't loaded yet: before, blank page icons and "docs.test/"; after, each site's own icon and "Q1 roadmap – Docs"](/posts/whats-new-in-1-57/tab-favicons.webp)

![The sidebar in light mode, before and after, with the Weather tab opened and still loading: before, "http://weather.test/"; after, "Weather in Lisbon"](/posts/whats-new-in-1-57/tab-title-loading.webp)

## Also in 1.57

- **Pinning a tab works again.** On the computer it failed with an error about `crypto.hash`.
- **Seeking in a video on an older drive works.** On a drive made before multi-writer drives, a jump to the middle of a video sent the whole file back, so the video couldn't skip ahead.
- **The phone's "Update your computer" strip closes** once you tap Update.
- More of Nomad's code is now TypeScript, which catches mistakes before they reach you.

The full list of changes is in the [changelog](https://github.com/knownasilya/nomad/blob/main/CHANGELOG.md). If something doesn't work the way you expect, [open an issue](https://github.com/knownasilya/nomad/issues).
