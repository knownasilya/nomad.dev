---
title: Widgets for the home page
description: Let people add a small page from your drive to their Nomad home page as a card, kept live, updated on a schedule, or refreshed by hand.
---

A drive can offer **widgets**: small pages that people add to their home page (the new tab page and
the toolbar's Home button) as cards. A club drive might offer its newest posts, a weather station its
latest reading, a household drive whose turn it is to water the plants.

You list them in the drive's [`index.json`](/docs/api/developers/index.json-manifest/). Nothing is
added for anyone: a person adds a widget with a click, from the drive's site info panel or from
**Customize → Add a Widget From a Drive…** on their home page, which lists the widgets of the drives
in that Space's library.

![A home page with three widgets from the Riverside Garden Club drive: Latest posts (Live), Weather station (Updates every 5 minutes) and Watering rota (Updates when you refresh it), each with when it last loaded and a Refresh button](/docs/home-widgets/home-light.webp)

![The Add a widget from a drive picker lists the drive's three widgets with their descriptions and how each stays fresh](/docs/home-widgets/picker-light.webp)

## Declaring widgets

```json
{
  "title": "Riverside Garden Club",
  "widgets": [
    {
      "id": "latest",
      "title": "Latest posts",
      "description": "The newest posts from the club",
      "src": "/widgets/latest.html",
      "refresh": "live",
      "height": 196
    },
    {
      "id": "station",
      "title": "Weather station",
      "src": "/widgets/station.html",
      "refresh": "polled",
      "interval": 300,
      "height": 104
    },
    {
      "id": "watering",
      "title": "Watering rota",
      "src": "/widgets/watering.html"
    }
  ]
}
```

Each widget has these fields:

| Field | | |
| --- | --- | --- |
| **id** | required | Lowercase letters, digits and `-`, up to 40 characters. Keep it stable: a card on someone's home page follows the widget by its id. |
| **src** | required | The widget's page, an absolute path in the drive (`/widgets/latest.html`). No `..` segments. |
| **title** | | Shown above the card and in the picker, up to 80 characters. Defaults to the id. |
| **description** | | One line for the picker, up to 200 characters. |
| **refresh** | | `"live"`, `"polled"` or `"static"` (the default). See below. |
| **interval** | | For `"polled"`: seconds between loads, 60 to 86400. Defaults to 900 (15 minutes). |
| **height** | | The card's height in pixels, 80 to 600. Defaults to 200. |
| **wide** | | `true` to span the whole board, like a wide card. |
| **reload** | | For `"live"`: `false` if your page watches the drive itself and should not be loaded again. |

A drive can list up to 12 widgets. Anything that isn't a valid widget is left out of the list.

## Keeping it fresh

- **`live`**: the card stays loaded, and Nomad loads it again soon after the drive changes (a write on
  this computer, a change from a peer, a published Draft), at most once every 10 seconds. If your page
  already follows the drive with `nomad.fs.watch()` and updates itself, set `"reload": false`.
- **`polled`**: loaded again every `interval` seconds while the home page is on screen. A page that was
  hidden when its time came loads as soon as it shows again.
- **`static`**: loaded once. The card's Refresh button loads it again.

Every card shows how it stays fresh and when it last loaded, with a Refresh button.

If you change a widget in your `index.json`, cards that people already added follow it (its page, its
mode, its size). If you remove a widget, its cards say the drive no longer offers it, and people can
remove them.

## What a widget can do

The card shows your page in a sandboxed frame at its own `hyper://` address, so it reads its own files
with `fetch('/posts.json')` or `nomad.fs.readFile('/posts.json')`, and keeps its own storage, like any
page of the drive. It sees nothing of the home page around it.

- It may use the read-only `nomad.fs` calls (`readFile`, `readdir`, `stat`, `query`, `watch`,
  `getInfo`) on **its own drive**. Writes, other drives, prompts and every other `nomad.*` API are
  refused.
- No camera, microphone, location, payments, passkeys, clipboard reads, fullscreen, modal dialogs or
  downloads.
- A link with `target="_blank"` opens in a new tab. A link with `target="_top"` opens in the home
  page's tab when it is clicked.

### On the phone

Nomad on Android shows the same widget cards on its home tab, under the drive's name, live, polled or
static as you set them. There the widget is a plain page from your drive: it has **no `nomad.*` API**,
so read your files with `fetch('/posts.json')`, which works on both. A tapped link opens in a new tab.
Cards are added and removed from the home page on a computer.

![Three widgets of a garden club drive on the phone's home tab](/docs/home-widgets/phone-home.webp)

### Asking for another height

A widget whose content changes size can ask for a height between 80 and 600 pixels:

```js
parent.postMessage({ nomadWidget: { height: document.documentElement.scrollHeight } }, '*')
```

### Light and dark

The home page follows the computer's light or dark setting. Give your widget a transparent background
and both color schemes, and it matches the card it sits in:

```css
:root { color-scheme: light dark; }
body { margin: 0; background: transparent; }
@media (prefers-color-scheme: dark) {
  :root { --muted: #9ca3af; }
}
```

## A whole example

`/widgets/latest.html`:

```html
<!doctype html>
<meta charset="utf-8" />
<link rel="stylesheet" href="/widgets/style.css" />
<ul id="list"></ul>
<script type="module" src="/widgets/latest.js"></script>
```

`/widgets/latest.js`:

```js
const posts = await (await fetch('/posts.json', { cache: 'no-store' })).json()
const list = document.getElementById('list')
for (const p of posts.slice(0, 4)) {
  const li = document.createElement('li')
  const a = Object.assign(document.createElement('a'), { href: p.url, target: '_top', textContent: p.title })
  li.append(a)
  list.append(li)
}
parent.postMessage({ nomadWidget: { height: document.documentElement.scrollHeight } }, '*')
```

With `"refresh": "live"`, a new post written to `/posts.json`, here or by another writer of the
drive, shows on everyone's card a few seconds later.

## Seeing where your widgets are

My Library's Drives page, on the computer and the phone, marks a drive that lists widgets
("3 widgets") and says which home pages show one ("On Personal’s home"). Hold or hover the chip for
the widgets' names.

![My Library on the phone: a drive with 3 widgets, on 2 home pages](/docs/home-widgets/phone-library.webp)

