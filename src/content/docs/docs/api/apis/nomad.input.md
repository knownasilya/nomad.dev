---
title: nomad.input
description: Game controllers, TV remotes and the keyboard as one set of buttons
slug: docs/api/apis/nomad.input
---

`nomad.input` lets a game or an app be used with a game controller, a TV remote or a keyboard. All three give the same buttons, so you write it once. It works on desktop and on the phone, and asks for no permission.

```js
const stop = nomad.input.on('press', (e) => {
  if (e.button === 'ok') jump(e.player)
})
```

A page sees a controller once one of its buttons is pressed while the page is open. That is how browsers work.

## Buttons

| Button | Controller | Keyboard and remote |
| --- | --- | --- |
| `up` `down` `left` `right` | D-pad or left stick | Arrow keys, W A S D |
| `ok` | A, or Cross | Enter, Space, a remote's OK |
| `back` | B, or Circle | Escape |
| `x` `y` | X and Y, or Square and Triangle | |
| `l1` `r1` `l2` `r2` | Shoulder buttons and triggers | |
| `l3` `r3` | Pressing a stick | |
| `menu` `view` `home` | Start, Select, the middle button | The Menu key (`menu`) |
| `play` | | A remote's Play/Pause |

Player `0` is the first controller, and the keyboard or remote too. Keys typed into a text field are left alone.

On Android, a remote's Back button goes back a page and doesn't reach yours.

## API

### nomad.input.on(type, fn)

Calls `fn` when something happens. Returns a function that stops it.

- `'press'`: `{ button, player, repeat, source }`. A held direction presses again with `repeat: true`. `source` is `'keys'` or `'gamepad'`.
- `'release'`: `{ button, player, source }`. Everything held is released when the page loses focus.
- `'connect'` and `'disconnect'`: `{ player, name }`.

### nomad.input.read([player])

What a player holds right now, for a game loop.

```js
function frame() {
  const p = nomad.input.read(0)
  ship.x += p.stick.x * speed
  if (p.r2) fire()
  requestAnimationFrame(frame)
}
```

Returns `{ connected, stick: { x, y }, stick2: { x, y } }` with `true` or `false` for every button. Sticks go from -1 to 1. `stick` follows the direction keys when the controller's stick is at rest.

### nomad.input.players()

The controllers connected now: `[{ player, name }]`.

### nomad.input.rumble([player], [options])

Shakes a controller. `options` are `ms` (200, up to 5000), `strong` and `weak` (0 to 1). Resolves to `false` when the controller can't.

### nomad.input.navigate([options])

Makes a page usable without a pointer. Directions move the focus to the nearest button, link or field, and `ok` presses it. Returns a function that stops it.

- `root`: an element or a selector, to stay inside it.
- `onBack`: called on `back`.

```js
const stopMenu = nomad.input.navigate({ root: '#menu', onBack: closeMenu })
```

If you call it again, the newest call is in charge until you stop it, so a dialog can open over a menu. Stop it before a game starts using the directions.

Give focused controls a clear style. It's the only pointer on a TV:

```css
:focus-visible { outline: 4px solid #2864dc; outline-offset: 4px; }
```
