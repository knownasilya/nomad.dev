---
title: nomad.fs
description: The single filesystem API for reading, writing, and managing hyper:// drives.
slug: docs/api/apis/nomad.fs
---

`nomad.fs` is **the** API for `hyper://` drives — reading and writing files, drive lifecycle
(create/fork/configure), and multi-writer collaboration, all through one surface. Every drive is an
[Autobase](/docs/api/advanced/collaborative-drives/) (multi-writer-capable, with a stable URL for life).

`stat()` returns real `mtime`, `ctime`, and `size`, and `get(path, 'json')`
parses JSON for you.

## API

### nomad.fs.drive(url)

Create a scoped drive handle. Its methods accept paths relative to the drive rather than full URLs.

```javascript
var drive = nomad.fs.drive('hyper://abc123../')
await drive.list('/')
```

Returns an **FsDrive** instance with all the methods below (scoped to the drive).

Every method also exists as a top-level, URL-first helper — e.g. `nomad.fs.readFile('hyper://abc123../index.html')`.

---

### Reading

* **getInfo(\[opts\])** — Drive info: `{ key, url, writable, title, description, type, collaborative, writerKey }`. `collaborative` is whether the drive currently accepts writer-access requests (see [Collaboration](#collaboration)). `writerKey` is this device's writer key for the drive, the key `listWriters()` and [peersockets](/docs/api/apis/nomad.peersockets/) report for it (`null` if it has none).
* **stat(path\[, opts\])** — `{ isFile(), isDirectory(), size, mtime, ctime, metadata }`. Real timestamps.
* **entry(path\[, opts\])** — The raw view entry `{ key, value: { blob, metadata } }`.
* **get(path\[, opts\])** — Read a file. `opts.encoding` is one of `utf8` (default), `binary`, `base64`, `hex`, or `json` (parses and returns the object).
* **readFile(path\[, opts\])** — Alias of `get`.
* **list(path\[, opts\])** — Entries under `path` (a flat, recursive key listing).
* **readdir(path\[, opts\])** — Immediate children. Pass `{ includeStats: true }` for `{ name, stat }`.
* **query(path\[, opts\])** — Backend-agnostic listing under a path/prefix.
* **diff(other\[, opts\])** — Changes vs another version (Hyperdrive only; empty on Autobase for now).

```javascript
var drive = nomad.fs.drive('hyper://abc123../')
var manifest = await drive.get('/index.json', 'json')   // parsed object
var st = await drive.stat('/index.json')                // st.mtime, st.ctime, st.size
var html = await drive.readFile('/index.html')
var posts = await drive.query('/posts/')
```

### Writing

* **put(path, data\[, opts\])** — Write a file. `data` may be a string, bytes (`Uint8Array`, `ArrayBuffer`), a `File` or `Blob`, or (with `encoding:'json'`) an object. Pass `{ inline: true }` to keep a small file (up to 4 KB) in the drive's view instead of a separate blob: peers see it sooner, since there's no blob to fetch. Larger inline writes are refused.
* **writeFile(path, data\[, opts\])** — Alias of `put`.
* **del(path\[, opts\])** / **unlink(path\[, opts\])** — Delete a file.
* **mkdir(path\[, opts\])** / **rmdir(path\[, opts\])** — Create / remove a directory.
* **updateMetadata(path, metadata\[, opts\])** / **deleteMetadata(path, keys\[, opts\])** — Set or remove a file's custom metadata (string keys and values). Only drives made before every drive became multi-writer (old Hyperdrives) keep it; on other drives these do nothing. On the scoped handle only.
* **symlink(target, linkname\[, opts\])** — Make `linkname` a link to `target`. Old Hyperdrives only, like metadata; a no-op elsewhere. On the scoped handle only.
* **copy(src, dst\[, opts\])** / **rename(src, dst\[, opts\])** — Works within and across drives.

```javascript
var drive = nomad.fs.drive('hyper://abc123../')
await drive.writeFile('/notes.txt', 'hello')
await drive.put('/data.json', { hi: true }, { encoding: 'json' })
await drive.rename('/notes.txt', '/notes-2.txt')
await drive.del('/data.json')
await drive.writeFile('/state.json', JSON.stringify(state), { inline: true })
```

A `File` or `Blob` can be any size. It streams into the drive, so a film doesn't have to fit in memory, and a `<video>` or `<audio>` that points at it starts at once and seeks:

```html
<input type="file" accept="video/*">
<video controls></video>
<script>
  document.querySelector('input').onchange = async (e) => {
    const file = e.target.files[0]
    await nomad.fs.writeFile('/videos/' + file.name, file)
    document.querySelector('video').src = '/videos/' + encodeURIComponent(file.name)
  }
</script>
```

The file appears in the drive once all of it is written. Nobody sees half a film.

Writes require the drive to be writable — a Hyperdrive you own, or an Autobase drive you are a writer of.

### Watching

### nomad.fs.watch(url\[, pathSpec\]\[, onChanged\])

Watch a drive, a folder (and everything in it), or one file for changes. Returns an `EventTarget` that emits `changed`.

```javascript
var drive = nomad.fs.drive('hyper://abc123../')
drive.watch('/posts/', () => rerender())
// or url-first:
nomad.fs.watch('hyper://abc123../', () => rerender())
```

### Drive lifecycle

These are top-level `nomad.fs` methods. `createDrive`/`createCollaborativeDrive`/`forkDrive` return a scoped **FsDrive**.

* **nomad.fs.createDrive(\[opts\])** — Create a new drive. `opts`: `{ title, description, collaborative, template }`. Locked / single-writer unless `collaborative: true`. `template` is a built-in starting point: `'blank'` (the default); `'document'`, a [Document drive](/docs/api/developers/document-drives/) several people edit at the same time; or one of the gallery's apps, `'blog'`, `'website'`, `'photo-album'`, `'forum'`, `'chess'`, `'magpies'` or `'moonbeam'` (the [Blog](/docs/templates/blog/), [Simple CMS](/docs/templates/simple-cms/), [Photo Album](/docs/templates/photo-album/), [Forum](/docs/templates/forum/), [Chess](/docs/templates/chess/), [Magpies](/docs/templates/magpies/) and [Moonbeam](/docs/templates/moonbeam/) templates). Document, Blog, Forum and Chess are collaborative unless you pass `collaborative: false`.
* **nomad.fs.createCollaborativeDrive(\[opts\])** — Same as `createDrive` but defaults to accepting writers; equivalent to `createDrive({ ..., collaborative: true })`.
* **nomad.fs.forkDrive(url\[, opts\])** — Fork an existing drive into a new one.
* **nomad.fs.configure(url, settings\[, opts\])** — Update the drive manifest (`title`, `description`, `type`, `thumb`, `links`) and/or `collaborative` (see below). Also on the scoped handle as `drive.configure(settings)`.
* **nomad.fs.isCollaborativeDrive(url)** — Boolean.
* **nomad.fs.loadDrive(url)** — Open a drive this device hasn't loaded yet, so it starts syncing. Resolves `true`.

```javascript
// Every new drive is a multi-writer-capable Autobase, but "collaborative" is a policy flag.
var drive = await nomad.fs.createDrive({ title: 'Notes' })          // locked (single-writer)
await nomad.fs.configure(drive.url, { collaborative: true })        // unlock later — SAME URL

var doc = await nomad.fs.createDrive({ title: 'Team plan', template: 'document' })
```

### Collaboration

Every drive is an Autobase and can gain writers **without its URL ever changing**. Whether it *accepts*
writers is a policy flag, `collaborative`, **locked by default**:

* A **locked** drive ignores writer-access requests entirely (it doesn't advertise the request channel).
* **Unlock** it any time via `configure(url, { collaborative: true })` — or automatically by inviting/approving a writer. The URL is unchanged, so a drive can start private and open up later.
* The owner is always the sole gate on who becomes a writer; `collaborative` just controls whether *unsolicited* requests are accepted.

**Writer management** (owner-side unless noted; also available on the scoped `drive` handle):

* **createInvite(url\[, opts\])** — Returns an invite link to share, `hyper://<key>/?invite=<token>`, and unlocks the drive. Whoever claims it is added as a writer at once by any device that writes the drive, with no approval step. A link works once and for 7 days; `opts`: `{ multiUse, days }` (1 to 30). The drive keeps only a hash of the token, and the owner can cancel a link from site info's Editors tab.
* **claimInvite(inviteUrl\[, opts\])** — Recipient accepts an invite link. Resolves to `{ writerKey, writable }` once the request is sent; the recipient can write as soon as one of the drive's writers is online. `opts`: `{ profileUrl }`, shown to the drive's editors.
* **requestAccess(url\[, opts\])** — Ask an already-collaborative drive for write access.
* **listRequests(url)** — Pending requests `[{ writerKey, profileUrl }]`.
* **watchRequests(url\[, onChanged\])** — `EventTarget` emitting `changed` when a request arrives.
* **approveRequest(url, writerKey\[, opts\])** / **denyRequest(url, writerKey)** — Owner accepts/rejects.
* **removeWriter(url, writerKey)** — Revoke a writer.
* **listWriters(url)** — `[{ writerKey, profileUrl }]`.

```javascript
var drive = nomad.fs.drive('hyper://abc123../')
var invite = await drive.createInvite()          // share this; drive is now collaborative
// …recipient: await nomad.fs.claimInvite(invite)
await drive.approveRequest(writerKey)
```

### Draft Mode

Stage edits to a drive **privately** — synced across *your own* devices but invisible to every other
peer — until you **Publish**. Backed by your Vault (ADR-0012), so a Draft never enters the drive's
replicated log. While Draft Mode is on, `put`/`writeFile`/`del` stage instead of going live; reads stay
on the published view unless you pass `{ draft: true }` to preview the merge. A Draft holds any kind of
file, text or binary, of any size.

* **beginDraft(url)** / **endDraft(url)** — Turn a drive's Draft Mode on/off. `{ on }`.
* **draftStatus(url)** — `{ mode, changes: [{ path, op: 'put'|'del', conflict }] }`. `conflict` is true when the base moved under a staged path since it was staged.
* **publishDraft(url\[, opts\])** — Fold the Draft onto the drive. `opts.paths` restricts to a subset/subtree; `opts.force` applies conflicting paths anyway. `{ published, conflicts }`.
* **discardDraft(url\[, opts\])** — Drop the Draft (or `opts.paths` subset). `{ discarded }`.
* **watchDraft(url\[, onChanged\])** — `EventTarget` emitting `changed` when the Draft mutates.
* **setDraftPreview(url, on)** — Render the merged Draft in *this tab* (used by the browser chrome's "Preview Draft" toggle). Local-only; never replicated.

```javascript
var drive = nomad.fs.drive('hyper://abc123../')
await drive.beginDraft()
await drive.writeFile('/posts/2026-07-04-hi/post.json', '{"title":"Hi"}')  // staged, not replicated
var preview = await drive.readFile('/posts/2026-07-04-hi/post.json', { draft: true })
await drive.publishDraft({ paths: ['/posts/2026-07-04-hi/'] })             // this post goes live
```

> Publish works only on a device that can write the drive; on a device you merely paired into, Publish is rejected — draft on your phone, Publish from the owning device.

### Import / export

* **importFromFilesystem(opts)** / **exportToFilesystem(opts)** / **exportToDrive(opts)** — Bulk copy between a drive and the local filesystem (or another drive). Only `nomad://` pages may call them. `opts`: `{ src, dst, ignore? }`, plus `overwriteExisting` for `exportToFilesystem`.

## Notes

* **A page can't open the private drive.** Calls on `hyper://private/` fail unless the user allows
  one path, for one hour. See [Private Drive](/docs/api/apis/private-drive/#who-can-open-it).
* **Nomad `hyper://` is a Nomad dialect.** Nomad drives are Autobase-backed and are not readable by
  generic `hyper://` clients.
