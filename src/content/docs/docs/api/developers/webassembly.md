---
title: WebAssembly in drive apps
description: Run WebAssembly in a drive's pages, and turn on cross-origin isolation in index.json for threaded wasm that needs SharedArrayBuffer.
---

A drive page runs WebAssembly the way any web page does. Put the `.wasm` file in the drive and load
it. Nomad serves it as `application/wasm`, so streaming compilation works, in the page and in a
Worker:

```js
const { instance } = await WebAssembly.instantiateStreaming(fetch('/app.wasm'))
instance.exports.main()
```

For what this makes possible, with templates to start from (a SQLite notebook, a toolbox of
command-line programs), see [Build with WebAssembly and Linux](/docs/api/developers/wasm-and-linux/).

Use absolute paths (`/app.wasm`, `/app.js`) when the drive has a [`fallback`](/docs/api/developers/frontends/)
shell, because the shell is served for any route.

## Threaded wasm: cross-origin isolation

Some wasm needs threads, and threads share memory through `SharedArrayBuffer`: Emscripten builds made
with `-pthread`, ffmpeg.wasm's multi-thread core, Rust with wasm-bindgen-rayon, SQLite's OPFS
storage. A browser gives `SharedArrayBuffer` only to a page that is **cross-origin isolated**, and a
page becomes isolated only through response headers, which a drive can't set file by file. So a drive
asks for it once, in its `/index.json`:

```json
{
  "title": "Video editor",
  "fallback": "/index.html",
  "crossOriginIsolated": true
}
```

Nomad then serves every file of the drive, the `fallback` shell included, with:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: credentialless
```

and its pages see `self.crossOriginIsolated === true`. Check it before you start a threaded build:

```js
const wasm = self.crossOriginIsolated ? '/app-mt.wasm' : '/app.wasm'
```

### What isolation costs

Leave it off unless the app needs threads. An isolated page:

- **loses `window.opener` with popups from other sites.** A sign-in popup on another origin can't
  report back to the page through `window.opener`.
- **embeds another site's `<iframe>` only when that site allows it**: the frame must send
  `Cross-Origin-Embedder-Policy` itself, or carry the `credentialless` attribute
  (`<iframe credentialless src="…">`).
- **loads other sites' images, styles and classic scripts without cookies.** That is what
  `credentialless` means. Nomad uses it instead of `require-corp`, so images from sites that never
  send `Cross-Origin-Resource-Policy` still load.

### Platform support

- **Nomad desktop** isolates a drive that asks, on both drive backends.
- **Nomad on Android** runs plain WebAssembly in drive pages, but its WebView doesn't give pages
  `SharedArrayBuffer`, so `crossOriginIsolated` stays `false` there. Ship a single-threaded build as
  the fallback.

## In AI code and Jobs

The code your AI runs with its `execute` tool, and a Job's `job.js`, can run WebAssembly too. Read
the file with `readDriveFile` and `base64: true` (up to 16 MB), then instantiate it:

```js
import { nomad } from 'nomad:runtime'

export default async function main() {
  const b64 = await nomad.readDriveFile({ path: '/bin/add.wasm', base64: true })
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const { instance } = await WebAssembly.instantiate(bytes)
  return instance.exports.add(40, 2)
}
```

That code has no WASI imports. A command-line program built for WASI runs in the
[drive terminal](/docs/api/advanced/webterm/#webassembly-programs) instead: `wasm ./tool.wasm args`.

