// A bakery's order counter and kitchen board, on one durable object (nomad.objects).
//
// The object's code is /objects/orders.js in this drive. This page only reads its state and calls
// its actions: every Device runs the same actions in the same order, so the counter, the kitchen and
// a customer's phone all show the same orders. People who can write this drive are the staff and
// see the Kitchen tab; anyone else is a customer, whose order passes through a staff Device online.

const $ = (id) => document.getElementById(id)
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const money = (n) => Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const when = (t) => new Date(t).toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })
const icon = {
  minus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  plus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  trash: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'
}
const STATUS = { placed: 'Waiting', baking: 'In the oven', ready: 'Ready to pick up', done: 'Picked up', cancelled: 'Cancelled' }

let state = null
let tab = 'counter'
const qty = new Map() // menu item -> how many in the basket
const MINE_KEY = 'bakery-orders:' + location.host
const mine = new Set(JSON.parse(localStorage.getItem(MINE_KEY) || '[]'))

if (!window.nomad?.objects) {
  $('banner').hidden = false
  $('banner').textContent = 'This page needs Nomad: open it as a collaborative drive in the Nomad browser.'
  $('order-form').querySelectorAll('input, button').forEach((el) => { el.disabled = true })
  throw new Error('nomad.objects is not available')
}

const orders = nomad.objects.get('orders')

// --- Calling an action ------------------------------------------------------------------------------

async function act (action, args, statusEl) {
  try {
    const r = await orders.call(action, args)
    if (r.error) throw new Error(r.error)
    if (statusEl) show(statusEl, '')
    return r
  } catch (err) {
    if (statusEl) show(statusEl, err.message || String(err), 'bad')
    return null
  } finally {
    await refresh()
  }
}

function show (el, text, kind) {
  el.textContent = text
  el.className = 'status' + (kind ? ' ' + kind : '')
}

// --- Counter ----------------------------------------------------------------------------------------

function basket () {
  return state.menu.filter((m) => !m.soldOut && qty.get(m.name) > 0).map((m) => ({ name: m.name, qty: qty.get(m.name), price: m.price }))
}

function renderMenu () {
  $('menu').innerHTML = state.menu.map((m) => {
    const n = qty.get(m.name) || 0
    const name = esc(m.name)
    return `<li class="item${m.soldOut ? ' soldout' : ''}">
      <div class="grow">${name} ${m.soldOut ? '<span class="badge">Sold out</span>' : ''}</div>
      <span class="price">${money(m.price)}</span>
      <button type="button" class="icon-btn" data-qty="-1" data-name="${name}" ${n && !m.soldOut ? '' : 'disabled'}
        title="One less ${name}" aria-label="One less ${name}">${icon.minus}</button>
      <span class="qty" aria-label="${n} in your order">${n}</span>
      <button type="button" class="icon-btn" data-qty="1" data-name="${name}" ${m.soldOut ? 'disabled' : ''}
        title="One more ${name}" aria-label="One more ${name}">${icon.plus}</button>
    </li>`
  }).join('')
  const lines = basket()
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0)
  $('total').textContent = lines.length ? `Total ${money(total)}` : 'Pick something from the menu'
  $('place').disabled = !state.open || !lines.length
}

$('menu').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-qty]')
  if (!b) return
  const name = b.dataset.name
  qty.set(name, Math.max(0, Math.min(50, (qty.get(name) || 0) + Number(b.dataset.qty))))
  renderMenu()
})

function orderLine (o) {
  return o.items.map((l) => `${l.qty} × ${esc(l.name)}`).join(', ')
}

function statusBadge (o) {
  if (o.late && o.status === 'ready') return '<span class="badge late">Late for pickup</span>'
  return `<span class="badge ${o.status}">${STATUS[o.status]}</span>`
}

function renderMine () {
  const list = state.orders.filter((o) => mine.has(o.id)).sort((a, b) => b.placedAt - a.placedAt)
  $('mine').innerHTML = list.map((o) => `<li class="item"><div class="grow">
      <div><strong>#${o.number}</strong> ${orderLine(o)}</div>
      <div class="quiet">Pickup ${esc(when(o.pickupAt))} · ${money(o.total)}</div>
    </div>${statusBadge(o)}</li>`).join('')
  $('mine').parentElement.querySelector('.empty')?.remove()
  if (!list.length) $('mine').insertAdjacentHTML('afterend', '<p class="empty">Orders you place show here, with their status.</p>')
}

$('order-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  const items = basket()
  $('place').disabled = true
  show($('order-status'), state.staff ? 'Placing your order…' : 'Sending your order to the bakery…')
  localStorage.setItem('bakery-name', $('name').value)
  const r = await act('order', {
    name: $('name').value,
    items,
    pickupAt: new Date($('pickup').value).getTime(),
    note: $('note').value
  }, $('order-status'))
  if (!r) return
  mine.add(r.id)
  localStorage.setItem(MINE_KEY, JSON.stringify([...mine]))
  qty.clear()
  $('note').value = ''
  show($('order-status'), 'Order placed. We’ll have it ready.', 'ok')
  render()
})

// --- Kitchen ----------------------------------------------------------------------------------------

const NEXT = { placed: ['start', 'Start baking'], baking: ['ready', 'Ready'], ready: ['pickedUp', 'Picked up'] }

function renderKitchen () {
  for (const status of ['placed', 'baking', 'ready']) {
    const list = state.orders.filter((o) => o.status === status).sort((a, b) => a.pickupAt - b.pickupAt)
    $('n-' + status).textContent = list.length || ''
    const [action, label] = NEXT[status]
    const col = $('col-' + status)
    col.innerHTML = list.map((o) => `<li class="item"><div class="grow">
        <div><strong>#${o.number}</strong> ${esc(o.name)} ${o.late ? '<span class="badge late">Late</span>' : ''}</div>
        <div>${orderLine(o)}</div>
        ${o.note ? `<div class="quiet">“${esc(o.note)}”</div>` : ''}
        <div class="quiet">Pickup ${esc(when(o.pickupAt))} · ${money(o.total)}</div>
        <div class="row">
          <button class="btn primary" data-do="${action}" data-id="${o.id}">${label}</button>
          <button class="btn link" data-do="cancel" data-id="${o.id}">Cancel</button>
        </div>
      </div></li>`).join('')
    col.parentElement.querySelector('.empty')?.remove()
    if (!list.length) col.insertAdjacentHTML('afterend', '<p class="empty">Nothing here.</p>')
  }
  const waiting = state.orders.filter((o) => o.status === 'placed').length
  $('kitchen-count').textContent = waiting || ''

  $('menu-edit').innerHTML = state.menu.map((m) => {
    const name = esc(m.name)
    return `<li class="item">
      <div class="grow">${name} <span class="price">${money(m.price)}</span></div>
      <label class="check" style="margin:0"><input type="checkbox" data-soldout="${name}" ${m.soldOut ? 'checked' : ''}> Sold out</label>
      <button class="icon-btn" data-remove="${name}" title="Take ${name} off the menu" aria-label="Take ${name} off the menu">${icon.trash}</button>
    </li>`
  }).join('')
  $('open-toggle').checked = state.open
  const finished = state.orders.filter((o) => o.status === 'done' || o.status === 'cancelled').length
  $('done-line').textContent = finished ? `${finished} finished order${finished === 1 ? '' : 's'} on the board.` : 'No finished orders.'
  $('tidy').disabled = !finished
}

$('kitchen').addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-do], button[data-remove]')
  if (!b) return
  b.disabled = true
  if (b.dataset.remove) await act('removeItem', { name: b.dataset.remove }, $('kitchen-status'))
  else await act(b.dataset.do, { id: b.dataset.id }, $('kitchen-status'))
})

$('kitchen').addEventListener('change', (e) => {
  const name = e.target.dataset?.soldout
  if (name) act('soldOut', { name, soldOut: e.target.checked }, $('kitchen-status'))
})

$('open-toggle').addEventListener('change', (e) => act('setOpen', { open: e.target.checked }, $('kitchen-status')))
$('tidy').addEventListener('click', () => act('tidy', {}, $('kitchen-status')))

$('add-item').addEventListener('submit', async (e) => {
  e.preventDefault()
  const f = e.target
  const r = await act('addItem', { name: f.elements.name.value, price: Number(f.elements.price.value) }, $('kitchen-status'))
  if (r) f.reset()
})

// --- Tabs, header and the network line -------------------------------------------------------------

$('tabs').addEventListener('click', (e) => {
  const b = e.target.closest('.tab')
  if (!b) return
  tab = b.dataset.tab
  render()
})

async function renderNet () {
  const i = await orders.info().catch(() => null)
  if (!i) return
  const parts = []
  if (i.writable) parts.push(i.host ? 'This device runs the bakery’s timers' : 'Another staff device runs the timers')
  else parts.push(i.writersOnline ? 'Connected to the bakery' : 'No one from the bakery is online right now, so orders can’t go through')
  if (i.alarms.length) parts.push(`${i.alarms.length} timer${i.alarms.length === 1 ? '' : 's'} waiting`)
  $('net').textContent = parts.join(' · ')
}

function render () {
  if (!state) return
  const staff = state.staff
  if (!staff) tab = 'counter'
  $('tabs').hidden = !staff
  for (const b of document.querySelectorAll('.tab')) b.setAttribute('aria-selected', String(b.dataset.tab === tab))
  $('counter').hidden = tab !== 'counter'
  $('kitchen').hidden = tab !== 'kitchen'
  $('who').hidden = false
  $('who').textContent = staff ? 'Staff' : 'Customer'
  $('open-pill').hidden = false
  $('open-pill').textContent = state.open ? 'Open for orders' : 'Closed'
  $('open-pill').className = 'pill ' + (state.open ? 'open' : 'closed')
  $('banner').hidden = state.open
  $('banner').textContent = state.open ? '' : 'The bakery isn’t taking orders right now.'
  renderMenu()
  renderMine()
  if (staff) renderKitchen()
  document.title = (tab === 'kitchen' ? 'Kitchen · ' : '') + ($('title').textContent || 'Bakery')
  renderNet()
}

async function refresh () {
  try {
    state = await orders.read()
    render()
  } catch (err) {
    $('banner').hidden = false
    $('banner').textContent = 'The orders aren’t ready: ' + (err.message || err)
  }
}

// --- Start ------------------------------------------------------------------------------------------

function defaultPickup () {
  const d = new Date(Date.now() + 60 * 60 * 1000)
  d.setMinutes(Math.ceil(d.getMinutes() / 15) * 15, 0, 0)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

$('pickup').value = defaultPickup()
$('name').value = localStorage.getItem('bakery-name') || ''
fetch('/index.json').then((r) => r.json()).then((m) => {
  if (m.title) $('title').textContent = m.title
  render()
}).catch(() => {})

orders.addEventListener('change', refresh)
setInterval(renderNet, 15000)
refresh()
