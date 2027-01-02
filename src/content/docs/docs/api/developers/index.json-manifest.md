---
title: Index.json Manifest
slug: docs/api/developers/index.json-manifest
---

Every hyperdrive contains a manifest file at `/index.json` that stores metadata about the drive.

## Fields

**title** String. A human-readable name for the drive.

**description** String. A short description of the drive's contents.

**type** String. A type identifier that applications can use to interpret the drive's purpose. Common values:
- `"unwalled.garden/person"` — a personal profile drive
- `"unwalled.garden/website"` — a general website

**thumb** String. Path (within the drive) to the thumbnail image. Supports any image format. Defaults to `/thumb` if not set.

```json
{
  "thumb": "thumb.png"
}
```

The explorer sidebar and drive view use this image to represent the drive. If omitted, the browser looks for a file named `/thumb` at the drive root.

**author** Object. Information about the drive's author.
- **url** String. The hyper:// URL of the author's profile drive.

```json
{
  "author": { "url": "hyper://abc123.../" }
}
```

**forkOf** String. The hyper:// URL of the drive this one was forked from.

**links** Object. A map of named link arrays, used for associating related resources.

```json
{
  "links": {
    "license": [{ "href": "https://creativecommons.org/licenses/by/4.0/" }]
  }
}
```

**csp** String. A [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP) header value applied to all pages served from the drive.

**fallback** String. Absolute in-drive path to an HTML app shell served — as a 200 rewrite, URL unchanged — when a page navigation asks for a path with no file. Real files always win; sub-resource fetches never fall back. This is how a drive becomes a Single Page App; see [Frontends](/docs/api/developers/frontends/).

```json
{ "fallback": "/index.html" }
```

**crossOriginIsolated** Boolean. When `true`, every file of the drive is served with `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: credentialless`, so its pages are cross-origin isolated and get `SharedArrayBuffer`, which threaded WebAssembly needs. Plain WebAssembly works without it. Isolation has costs (popups from other sites lose `window.opener`, and another site's `<iframe>` needs its own COEP or the `credentialless` attribute); see [WebAssembly in drive apps](/docs/api/developers/webassembly/).

```json
{ "crossOriginIsolated": true }
```

**ai** Boolean or String. Gives this Drive's pages a system prompt for [`nomad.ai`](/docs/api/apis/nomad.ai/). It sets the prompt only: the model is always the user's choice. See the `nomad.ai` docs for the resolution order (Drive → Space default → no prompt).

- **`true`** — use this Drive's own `/ai/system.md`.
```json
{ "ai": true }
```

- **Pointer** — delegate to another Drive's AI Config entirely.
```json
{ "ai": "hyper://abc123..." }
```

**collaborative** Boolean. Whether the drive accepts new writers. Every drive is multi-writer-capable, but writers can only be invited while this is `true`. Don't edit it by hand — it's managed by [`nomad.fs.configure()`](/docs/api/apis/nomad.fs/) (and the drive UI), which persists it here.

```json
{ "collaborative": true }
```

**indexable** Boolean. Opts the drive into public discovery — when `true`, it announces itself so search engines can find it. Absent/`false` = never listed. **topics** Array of up to 5 lowercase slug categories (browsable facets). **keywords** Array of up to 12 free-text search terms (matched with title & description). Managed by [`nomad.fs.configure()`](/docs/api/apis/nomad.fs/) and the Site Info panel. See [Discovery & Search](/docs/api/developers/discovery-and-search/) for the Topics-vs-Keywords distinction and how the index works.

```json
{ "indexable": true, "topics": ["gardening"], "keywords": ["raised beds", "compost"] }
```

**widgets** Array. Small pages from this drive that people can add to their Nomad home page as cards, each kept `live`, `polled` on a schedule, or `static` (refreshed by hand). People can also pin one to their sidebar. See [Widgets for the home page](/docs/api/developers/home-widgets/).

```json
{
  "widgets": [
    { "id": "latest", "title": "Latest posts", "src": "/widgets/latest.html", "refresh": "live" }
  ]
}
```

**app** Object. Says the drive is a game or an app, so [TV mode](/docs/api/beginner/tv-mode/) lists it on its Games and apps page.
- **kind** String. `"game"` or `"app"`.
- **cover** String. The path of its picture in the drive, such as `"/cover.svg"`: an SVG, PNG, JPEG or WebP, wider than tall (16 by 9).
- **players** Number. How many can play at once, 1 to 16. Defaults to 1.
- **input** String. `"controller"` if it needs a game controller, `"remote"` if arrow keys and Enter are enough (the default). Read both with [`nomad.input`](/docs/api/apis/nomad.input/).

```json
{ "app": { "kind": "game", "players": 2, "input": "controller" } }
```

## Full example

```json
{
  "title": "My Hyper Website",
  "description": "A personal site and blog",
  "type": "unwalled.garden/website",
  "thumb": "thumb.png",
  "author": { "url": "hyper://abc123...ef/" },
  "links": {
    "license": [{ "href": "https://creativecommons.org/licenses/by/4.0/" }]
  },
  "csp": "default-src 'self'",
  "fallback": "/index.html",
  "ai": true
}
```
