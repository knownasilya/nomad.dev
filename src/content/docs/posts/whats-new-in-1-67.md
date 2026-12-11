---
categories:
  - Announcements
  - Releases
date: "2026-12-11"
description: 3D models open in Assets, drive pages can run threaded WebAssembly, the drive terminal runs wasm programs and sends HTTP requests with your secrets, and the Linux machine can grow.
title: "Nomad 1.67: 3D models, and WebAssembly everywhere"
---

Everything below is in [Nomad 1.67](https://github.com/knownasilya/nomad/releases/tag/v1.67.0). Your app updates itself, or you can download it from the release page.

## 3D models in Assets

[Assets](/posts/whats-new-in-1-47/) now open 3D models: glTF and GLB, OBJ, STL, PLY, FBX and 3MF. Each one gets a thumbnail in the grid, like a photo or a PDF.

![Assets with six 3D models in the grid: a gold gear, a teapot, a vase, a rainbow knot, orange steps and a glTF scene](/posts/whats-new-in-1-67/assets-grid.webp)

Open one to look at it from every side. Drag to turn it, scroll to zoom, and right-drag to move it. **Spin** turns it on its own and **Reset view** brings it back. The line at the bottom says how many triangles and parts it has.

![gear.glb open in Assets, saved by your AI: a gold gear on a grid, with Spin and Reset view buttons and 5,940 triangles, 2 parts](/posts/whats-new-in-1-67/model-viewer.webp)

On the phone it's the same viewer: drag to turn, pinch to zoom, and two fingers to move. A model never fetches anything. If a `.gltf` needs a `.bin` or textures kept beside it, it says so instead. Save a GLB instead, which holds everything in one file.

## WebAssembly in drives

**Threaded wasm in drive pages.** Plain WebAssembly already ran in a drive's pages. Builds that use threads (Emscripten with `-pthread`, ffmpeg.wasm's multi-thread core, Rust with wasm-bindgen-rayon, SQLite's OPFS storage) need `SharedArrayBuffer`, which a browser gives only to a cross-origin isolated page. Now a drive asks for that in its `index.json`:

```json
{
  "title": "Video editor",
  "fallback": "/index.html",
  "crossOriginIsolated": true
}
```

Every page of the drive then has `self.crossOriginIsolated === true`. It costs a little, so leave it off unless the app needs threads. [WebAssembly in drive apps](/docs/api/developers/webassembly/) explains what changes. This works on the desktop; Android's WebView doesn't give pages `SharedArrayBuffer`, so ship a single-threaded build for the phone.

**wasm programs in the drive terminal.** `wasm ./bin/tool.wasm` (or just `./bin/tool.wasm`) runs a command-line program built for WASI, the kind Rust, C, Go and Zig make. The folder you're in is its `/`, and what it writes is saved to the drive when it ends, so `versions` shows the change. It has no network and sees nothing else on your computer.

![The drive terminal in Garden tools runs ./bin/tool.wasm upper notes.txt out/NOTES.txt, which writes out/NOTES.txt; cat shows it in capitals; a second run ends with exit code 3](/posts/whats-new-in-1-67/terminal-wasm.webp)

**In your AI's code and Jobs.** Code your AI runs, and a Job's `job.js`, can read a `.wasm` from a drive (`readDriveFile` with `base64: true`) and run it.

## HTTP requests from the terminal

The drive terminal has `http`, written like [HTTPie](https://httpie.io/docs/cli): `Name:value` adds a header, `field=value` a JSON field, `field:=json` a raw value and `param==value` a query parameter. `--offline` shows the request without sending it.

`--secret NAME` adds one of your [secrets](/posts/whats-new-in-1-30/#secrets) from **My Library → Secrets**, where you set it to go and only to its hosts. The terminal page never sees the value, and the answer shows `[secret NAME]` where it would appear.

![http api.github.com/user with GITHUB_TOKEN shows the status, headers and a colored JSON body, with the token shown as [secret GITHUB_TOKEN]; then an --offline POST shows the request it would send](/posts/whats-new-in-1-67/terminal-http.webp)

The terminal's AI can run `http` and `wasm` too, after your yes. It asks every time before `http`. See the [drive terminal](/docs/api/advanced/webterm/#http-requests) docs.

## A bigger Linux machine

The experimental [Linux machine](/docs/api/advanced/webterm/#linux-commands-experimental) used to have 1 GB of memory, one processor and a 4 GB disk. Now **Settings → Experimental** has a **Size** section: memory up to 4 GB (half your computer's), up to 16 processors, and a disk up to 128 GB. The disk takes only the space it fills, and it can grow but not shrink. A new size restarts the machine once nothing runs in it, and what you installed stays.

While it runs, **Usage** graphs its processors and memory over the last 3 minutes and shows how full its disk is, so you can tell whether a slow or failing command needs more.

![Settings → Experimental: the Linux machine set to 2 GB of memory, 4 processors and a 16 GB disk, running one command, with usage graphs for processors at 10%, memory at 300 MB of 1.9 GB and the disk 11% full](/posts/whats-new-in-1-67/linux-size-usage.webp)

When a command runs out of memory or disk, or before work that plainly needs more, your AI can ask for a bigger machine. The prompt shows each size it wants and why, and nothing changes unless you allow it. It asks every time, on your computer and in the phone's AI panel.

![The AI assistant wants to make your Linux machine bigger: memory 1 GB to 2 GB and disk 4 GB to 16 GB, because installing PyTorch needs about 6 GB of disk and its build runs out of memory at 1 GB](/posts/whats-new-in-1-67/linux-grow-prompt.webp)

## New on this site

[Build with WebAssembly and Linux](/docs/api/developers/wasm-and-linux/) walks through what you can make with all of this, with two new templates to start from: a [SQL Notebook](/docs/templates/sql-notebook/) that runs SQLite in a drive page, and a [Wasm Toolbox](/docs/templates/wasm-toolbox/) of command-line programs for the terminal.
