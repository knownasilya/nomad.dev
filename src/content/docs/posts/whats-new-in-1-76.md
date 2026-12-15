---
categories:
  - Announcements
  - Releases
date: "2026-12-15"
description: Your AI can now build home page widgets into your drives, and it knows which kind of home card fits what you ask for. The Draft icon also shows up the moment the AI changes a drive.
title: "Nomad 1.76: your AI builds drive widgets"
---

Everything below is in [Nomad 1.76](https://github.com/knownasilya/nomad/releases/tag/v1.76.0). Your app updates itself, or you can download it from the release page.

## Ask your AI for a widget

[Drive widgets](/posts/whats-new-in-1-73/) are pages from one of your drives that show on your home page and stay fresh. Your AI assistant now knows how to make them. Ask for "a widget for my blog's latest posts" and it writes the widget page into the drive and lists it in the drive's `index.json`.

<img src="/posts/whats-new-in-1-76/widget-chat.webp" width="420" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="The AI Sidebar on Ada's Blog. Asked for a widget that shows the latest posts, the AI opened the drive widgets guide, read index.json, and wrote widgets/latest.html and index.json. Its answer says the widget refreshes live, that both files are in the blog's Draft, and to add the card from Customize, Add a Widget From a Drive." />

- **It follows the same rules Nomad does.** The widget page reads the drive with `fetch`, so it works on the phone too, and it uses a clear background, so it fits your home page in light and dark. It picks a refresh mode (live, polled or static), and asks for a height when it needs one.
- **You add the card.** The AI can't put a widget on your home page. Add it from **Customize → Add a Widget From a Drive**, or from the drive's site info.
- **It knows which kind of card fits.** Your home page can hold pinned cards, live cards, a Job's card and drive widgets. When you ask for something on your home page, the AI now picks the kind that suits it. It prefers the kinds that need no AI run to stay current, and it picks a drive widget when the data already lives in a drive or other people should see the same card. A drive widget is also the one kind your phone's home tab shows.

The developer docs have the same comparison: see [Widget or another kind of card?](/docs/api/developers/home-widgets/#widget-or-another-kind-of-card).

## The Draft icon shows up right away

When the AI changes a drive that has Draft Mode on, its edits stage in the drive's Draft. The pen nib in the address bar, which previews the Draft, used to show up only after you reloaded the page. Now it shows up as soon as the first file is staged, and goes away when you publish or discard the Draft.

<img src="/posts/whats-new-in-1-76/draft-icon.webp" width="800" style="border:1px solid var(--sl-color-gray-5);border-radius:8px" alt="Nomad's address bar on Ada's Blog, with the pen nib Draft icon to the left of the link and share buttons." />

The classic editor and the file explorer also keep their Draft badge up to date when a different tab, or the AI, changes the drive.
