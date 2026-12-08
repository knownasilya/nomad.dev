---
title: nomad.objects
description: Durable objects in a collaborative drive. Shared state with actions, run in the same order on every Device, and timers that fire on their own.
slug: docs/api/apis/nomad.objects
---

A durable object is shared state with code around it. You write the object's actions once, as a file in
your drive. Every Writer's calls become signed messages in the drive, and every Device runs them through
the code in the same order, so everyone reaches the same state. There is no server: the drive is the
object's storage and its log, and it replicates like any other file.

Use one when a drive app needs one place where things happen in order: orders in a shop, a booking
sheet, a turn-based game, a shared counter. It also gives you **alarms**, actions that run at a time you
set, even when nobody has the page open.

:::note
`nomad.objects` works only on the pages of a **collaborative drive** (an Autobase drive), and only for
that drive's own objects. Desktop and the phone both run them. The phone opens an object when a page
of its drive asks for it, and runs it only while Nomad is open there, so leave alarms to a computer
that writes the drive: it keeps its objects running with no page open.
:::

## Writing an object

An object is the file `/objects/<name>.js` in your drive. Its default export has:

- `initial()`: the state before any message.
- `actions`: one function per action, `(state, args, ctx)`. Change `state` in place, or return a new one.
  Throw to refuse the call: the message is kept but changes nothing, on every Device.
- `view(state, ctx)` (optional): what a page gets from `read()`. Its `ctx` has `caller` (the reading
  Device's writer key, or `null`), `writer` and `at`. Leave it out to give the whole state.

```javascript
// /objects/orders.js
export default {
  initial: () => ({ orders: [] }),

  actions: {
    order (state, { item }, ctx) {
      if (!item) throw new Error('Pick an item')
      state.orders.push({ id: ctx.id, item, by: ctx.caller, at: ctx.at })
      // remind in an hour; the key lets a later call replace or cancel it
      ctx.schedule(ctx.at + 60 * 60 * 1000, 'remind', { id: ctx.id }, 'remind:' + ctx.id)
    },
    collect (state, { id }, ctx) {
      state.orders = state.orders.filter(o => o.id !== id)
      ctx.cancel('remind:' + id)
    },
    remind (state, { id }) {
      const order = state.orders.find(o => o.id === id)
      if (order) order.late = true
    }
  },

  view (state, ctx) {
    // Writers see everything, visitors only a count
    return ctx.caller ? state : { count: state.orders.length }
  }
}
```

### The sandbox

The code runs in a sandbox ([QuickJS](https://bellard.org/quickjs/) in WebAssembly), because a drive's
code is often someone else's. It has plain JavaScript and nothing else: no `fetch`, no timers, no
`import` of other files, no DOM.

It must give the same answer on every Device, so:

- `Date.now()` and `new Date()` are the message's time, not the clock's.
- `Math.random()` (and `ctx.random()`) is seeded from the message's id.
- Actions are synchronous. An `async` action is refused.
- Each call has a fixed budget of work. A call that runs past it (an endless loop) is refused, at the
  same point on every Device.

### The `ctx` argument

| Field | What it is |
| --- | --- |
| `ctx.caller` | The writer key (hex) of the Device that made the call, or `null` for a visitor's call or an alarm. |
| `ctx.writer` | `true` when a Writer made the call itself; `false` for a visitor's relayed call or an alarm. |
| `ctx.at` | The message's time, in milliseconds. |
| `ctx.id` | The message's id, unique. |
| `ctx.seq` | Its place in the order. |
| `ctx.alarm` | For an alarm, its key; otherwise `null`. |
| `ctx.random()` | The seeded random number generator. |
| `ctx.schedule(at, action, args?, key?)` | Run `action` with `args` at time `at` (ms or a Date). Returns the alarm's key. Scheduling with a key that is already set replaces it. |
| `ctx.cancel(key)` | Drop a pending alarm. |

Every message is signed by the Device that appended it, and a message is used only when its signature
checks and its key writes (or wrote) the drive. So `ctx.caller` is who really called; a page can't
pretend to be someone else.

## Using an object from a page

The [Bakery Orders template](/docs/templates/bakery/) is a whole app built this way.

```javascript
const orders = nomad.objects.get('orders')

render(await orders.read())
orders.addEventListener('change', async () => render(await orders.read()))

document.querySelector('form').addEventListener('submit', async e => {
  e.preventDefault()
  const r = await orders.call('order', { item: e.target.item.value })
  if (r.error) alert(r.error)
})
```

### nomad.objects.get(name)

Get the object `name` of this page's drive. `name` is the file name in `/objects/` without `.js`.

* **name** String. Letters, digits, `-` and `_`.
* Returns **NomadObject**, an `EventTarget`.

### object.read()

The object's state as `view` gives it to this Device (or the whole state, with no `view`).

* Returns **Promise&lt;any&gt;**. Rejects while the object isn't ready, for example when its code
  doesn't load.

### object.call(action, args?)

Call an action. On a Device that writes the drive, the message is appended and applied here at once.
On a Device that doesn't, the call is sent to a Writer that is online, which appends it for you; then
`ctx.caller` is `null`. With no Writer online, it fails.

* **action** String. The action's name.
* **args** Any JSON value. At most 64 KB.
* Returns **Promise&lt;Object&gt;**
  * **id** String. The message's id.
  * **seq** Number. Its place in the order.
  * **applied** Boolean. Whether it changed the state.
  * **error** String. Why it was refused, if it was.

### object.info()

What's going on with the object on this Device.

* Returns **Promise&lt;Object&gt;**
  * **ready** Boolean. The code loaded and the history is folded.
  * **error** String or null. Why the code didn't load.
  * **writable** Boolean. This Device writes the drive.
  * **host** Boolean. This Device runs the alarms right now.
  * **messages**, **applied** Numbers. Messages seen, and those that changed the state.
  * **alarms** Array of `{ key, at, action }`, the pending alarms.
  * **rejected** Array of `{ id, error }`, the refused messages.
  * **peers**, **writersOnline** Numbers. Devices with the object open, and how many of them write it.

### Event: "change"

Fired when the state changed, from this Device or another.

* **version** Number.

## How it works

- **Messages are files.** A call is a file at `/.objects/<name>/<writerKey>/<seq>-<id>.json`. The
  drive replicates it like anything else, and it shows in the drive's version history.
- **One order.** Messages sort by `seq` (one more than the highest the caller had seen), then time,
  writer and id. A message that arrives late and belongs earlier makes every Device fold the history
  again, so all agree.
- **Changing the code** folds the whole history again under the new code. The state is always the
  current code over every message.
- **Alarms** are part of the state. When one is due, the Writer with the lowest key that has the object
  open (the **host**) runs it at once; any other Writer runs it 30 seconds later if the host hasn't. A
  second copy does nothing, so an alarm runs once.
- **Objects keep running.** A Device that writes the drive remembers the objects it opened and opens
  them again when Nomad starts, so alarms fire and visitors are answered with no page open.

## Debugging

Open `nomad://objects` (the **Objects Inspector**), or pick **Inspect objects** in a drive's site info
→ Tools. For each object this Device runs, it shows:

- the whole state, as the code keeps it (not what `view` gives a page)
- every message in order, with who sent it and whether it applied or was refused, and why
- the state right after any message: click it in the list
- the pending alarms, with **Fire now** to run one at once
- the code, and why it didn't load if it didn't
- a form to call an action by hand (a real call, which every Device sees)

## Limits

| | |
| --- | --- |
| Code (`/objects/<name>.js`) | 256 KB |
| A call's `args` | 64 KB |
| The state, as JSON | 4 MB |
| Pending alarms | 1,000 |
| Calls a visitor can relay | 30 a minute |

An object folds its whole history each time it opens, which is fine for thousands of messages, not
millions.
