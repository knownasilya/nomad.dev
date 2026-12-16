---
title: Build with WebAssembly and Linux
description: What WebAssembly and Nomad's Linux machine let a drive do, with working examples, and what is still only an idea.
---

A drive is usually a website: HTML, CSS and JavaScript that Nomad serves from files that sync peer to
peer. WebAssembly and the Linux machine turn it into something closer to an app platform. A drive can
carry real software (a database engine, a converter, a compiler) and run it on your own computer,
offline, with no server, and the results are files in the drive that sync like everything else.

This page shows what works today, with templates you can create in one click, and then lists the
ideas this opens up that aren't built yet.

## What works today

| | Where it runs | Platforms |
|---|---|---|
| [WebAssembly in a drive's pages](#real-software-in-a-drive-page) | the page, like any web page | desktop and Android |
| [Threaded WebAssembly](#heavy-apps-that-need-threads) (`SharedArrayBuffer`) | the page, once the drive asks for it | desktop |
| [Command-line tools in the drive terminal](#tools-you-can-share-and-run-safely) | the terminal's `wasm` command | desktop |
| [Linux programs](#real-linux-programs-experimental) | the Linux machine, behind a setting | desktop (the phone's AI uses the computer's) |
| [WebAssembly in AI code and Jobs](#a-workshop-for-your-ai) | `execute` code and `job.js` | desktop |

### Real software in a drive page

Any program that compiles to WebAssembly can ship inside a drive and run in its pages. Put the
`.wasm` file in the drive and load it, as on any website. The data it works on can be files in the
same drive, so it syncs to your other Devices and to the people you share it with.

The [SQL Notebook](/docs/templates/sql-notebook/) template is a working example: SQLite, compiled to
WebAssembly, running queries on a database file that lives in the drive. Saved queries sit next to
it in `/notebook.json`.

![The SQL Notebook in light and dark: the beds and harvests tables on the left, and the Harvest by crop query with its result](/docs/wasm-and-linux/notebook.webp)

The pattern is always the same three steps:

```js
// bytesOf / base64Of: base64 to bytes and back (in the template's app.js)
// 1. Load the engine from the drive.
const SQL = await initSqlJs({ locateFile: () => '/lib/sql-wasm.wasm' })
// 2. Read your data from the drive.
const db = new SQL.Database(bytesOf(await nomad.fs.readFile('/data/garden.sqlite', 'base64')))
// 3. Write changes back as a file: it syncs like any other.
await nomad.fs.writeFile('/data/garden.sqlite', base64Of(db.export()), 'base64')
```

The same goes for an image or PDF library, a Markdown or diagram renderer, a game engine, or a
language runtime: anything that reads and writes bytes. See
[WebAssembly in drive apps](/docs/api/developers/webassembly/) for the details.

### Heavy apps that need threads

Some builds use several threads and share memory between them: ffmpeg.wasm's fast core, Emscripten
programs built with `-pthread`, SQLite's OPFS storage, Rust with rayon. Browsers give that only to
cross-origin isolated pages, so a drive asks for it in its `index.json`:

```json
{ "title": "Video trimmer", "crossOriginIsolated": true }
```

Nomad's desktop app then serves the drive's pages isolated, and `self.crossOriginIsolated` is
`true`. Ship a single-threaded build too: Android's WebView doesn't isolate pages. The costs (popups
and frames from other sites) are listed in
[Threaded wasm](/docs/api/developers/webassembly/#threaded-wasm-cross-origin-isolation).

### Tools you can share and run safely

Command-line programs built for WASI run in the [drive terminal](/docs/api/advanced/webterm/#webassembly-programs)
with `wasm ./tool.wasm` or just `./tool.wasm`. A drive of tools is a toolbox anyone can open: share
its link and the other person runs the same tools, at the same version, with nothing to install.

The [Wasm Toolbox](/docs/templates/wasm-toolbox/) template has four small Rust tools (CSV to
Markdown, CSV totals, word counts, QR codes) with their source:

![The drive terminal in light and dark running the toolbox's csvstats, wordfreq, csv2md and qr on sample files](/docs/wasm-and-linux/toolbox.webp)

A tool is safe to run even when a stranger made it. It sees only the folder you run it in, it has no
network, and it can't reach anything else on your computer. When it ends, what it wrote is saved to
the drive, where `versions` shows the change and `restore` undoes it.

### Real Linux programs (experimental)

Turn on **Run Linux programs inside Nomad** in **Settings → Experimental** and the drive terminal
gets `linux`: a small Alpine Linux that runs inside Nomad, itself as WebAssembly. The drive you are
in is its folder, so the usual Unix tools work on your files:

```bash
linux wc -l posts/*/post.md | sort -n
linux sort -t, -k4 -n samples/harvest.csv | tail -3
# with "Let it use the internet" on:
linux sudo apk add python3
linux python3 scripts/report.py > report.md
```

![The drive terminal in light and dark, running linux ls -la, a sort and wc pipeline, and a cat of a missing file](/posts/whats-new-in-1-58/linux-terminal.webp)

It can see only the drive you are in, and has no internet until you allow it. It doesn't run
full-screen programs (`vim`, `top`) yet, and heavy computing is much slower than on the computer
itself. See [Linux commands](/docs/api/advanced/webterm/#linux-commands-experimental).

`linux docker compose up -d` starts a drive's `compose.yaml`, with no Docker daemon: each container
is its own small VM beside the machine ([unoci](https://github.com/taeold/unoci)), and the machine
reaches its ports at `host.docker.internal`, without taking any of your computer's own ports. See [Docker and Compose](/docs/api/advanced/webterm/#docker-and-compose).

You can keep [several machines](/docs/api/advanced/webterm/#several-machines), each with its own
disk, size and internet switch: `linux @build make` runs a line on `build`, and each Space can pick
which one its terminal and AI use.

### A workshop for your AI

Your own AI can use the same tools, always with you in the loop:

- **Linux commands.** The AI sidebar, the terminal's `?`, the @Assistant in a Space's chat, the
  phone's AI panel and other programs on your computer can run Linux commands (`runLinux`) after your
  yes for each one. So the AI can run a script, a build or `git status` on a drive and read the
  result. A drive is mounted read-only unless you let it change files. When a command needs more
  memory, processors or disk, the AI asks you to [make the machine bigger](/docs/api/advanced/webterm/#the-machines-size).
- **WebAssembly in its code.** The code the AI runs with `execute`, and a Job's `job.js`, can load a
  `.wasm` from a drive with `readDriveFile` and `base64: true`, and call it.
- **Requests with your secrets.** The terminal's `http` command and the AI's `httpRequest` add an
  API key from **My Library → Secrets** without the page or the AI ever seeing it.

![The prompt in light and dark: the AI assistant wants to run a python3 line in your Linux machine, in the drive Grocery prices, read-only](/posts/whats-new-in-1-61/linux-prompt.webp)

## Ideas this opens up

None of these are built yet. They are directions the pieces above make possible, and some you can
already try by hand.

- **Notebooks in other languages.** Python ([Pyodide](https://pyodide.org/)) or R
  ([webR](https://docs.r-wasm.org/webr/latest/)) in a drive page, the way the SQL Notebook runs
  SQLite, with the notebook and its data as drive files. Plain WebAssembly in a page is all it
  needs, but nobody has packaged one as a template yet.
- **Media tools with no upload.** A photo editor or video trimmer (ffmpeg.wasm) that works on files
  in the drive, so your photos never leave your Devices. Threaded builds need `crossOriginIsolated`,
  which is there on desktop.
- **A drive that carries its own toolchain.** A drive with its compilers and scripts in it, so
  opening it on any Nomad gives a working setup, like a dev container without Docker. Today the
  Linux machine keeps installed packages in the machine, not in the drive, though you can now keep
  [a machine per kind of work](/docs/api/advanced/webterm/#several-machines) and give each Space its own.
- **The AI builds and tests a drive app by itself.** It can already run commands one by one after
  your yes. A full loop (write code, build, run the tests, fix, publish) would need longer-running
  work and a way to review the whole change at once.
- **Jobs that run tools on a schedule.** A Job's `job.js` can call plain WebAssembly today. Running
  WASI tools or Linux commands from a Job, with nobody there to say yes, isn't allowed yet.
- **WASI tools in pages and on the phone.** The terminal's `wasm` command is desktop only. A drive
  page can run the same WASI programs with a WASI library in the page, which would bring a toolbox
  to Android too.

Have an idea or built something with these? Open an issue or a discussion on
[GitHub](https://github.com/knownasilya/nomad).
