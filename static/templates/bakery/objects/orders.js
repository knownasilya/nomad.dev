// The bakery's orders: a durable object (nomad.objects). Every Device runs these actions in the
// same order, so the counter and the kitchen always agree. The code runs in a sandbox: no fetch,
// no timers, and Date.now() is the time of the call.
//
// Who's who: ctx.caller is the writer key of the Device that made the call. People who can write
// this drive (add them from site info → Editors) are the staff. Anyone else who opens the drive is
// a customer: their calls pass through a staff Device that's online, and ctx.caller is null.

const LATE_AFTER = 30 * 60 * 1000 // a ready order not picked up for 30 minutes is late
const MAX_ITEMS = 20

function isStaff (ctx) {
  return ctx.caller !== null
}

function staffOnly (ctx) {
  if (!isStaff(ctx)) throw new Error('Only the bakery staff can do that')
}

function find (state, id) {
  const order = state.orders.find(o => o.id === id)
  if (!order) throw new Error('No such order')
  return order
}

function text (value, max) {
  return String(value ?? '').trim().slice(0, max)
}

export default {
  initial: () => ({
    open: true,
    menu: [
      { name: 'Sourdough loaf', price: 7, soldOut: false },
      { name: 'Croissant', price: 3.5, soldOut: false },
      { name: 'Cinnamon roll', price: 4, soldOut: false },
      { name: 'Baguette', price: 4.5, soldOut: false }
    ],
    orders: [],
    next: 1
  }),

  actions: {
    // A customer (or anyone on the staff) places an order.
    order (state, args, ctx) {
      if (!state.open) throw new Error('The bakery isn’t taking orders right now')
      const name = text(args.name, 60)
      if (!name) throw new Error('Add your name, so we know whose order it is')
      const pickupAt = Number(args.pickupAt)
      if (!Number.isFinite(pickupAt) || pickupAt <= ctx.at) throw new Error('Pick a pickup time in the future')
      const lines = (Array.isArray(args.items) ? args.items : []).slice(0, MAX_ITEMS).map(line => {
        const item = state.menu.find(m => m.name === line.name)
        if (!item) throw new Error(`“${text(line.name, 40)}” isn’t on the menu`)
        if (item.soldOut) throw new Error(`Sorry, ${item.name} is sold out`)
        const qty = Math.floor(Number(line.qty))
        if (!(qty >= 1 && qty <= 50)) throw new Error('Order between 1 and 50 of each')
        return { name: item.name, qty, price: item.price }
      })
      if (!lines.length) throw new Error('Pick something from the menu')
      state.orders.push({
        id: ctx.id,
        number: state.next++,
        name,
        note: text(args.note, 200),
        items: lines,
        total: lines.reduce((sum, l) => sum + l.qty * l.price, 0),
        pickupAt,
        placedAt: ctx.at,
        by: ctx.caller, // null for a customer
        status: 'placed',
        late: false
      })
    },

    start (state, { id }, ctx) {
      staffOnly(ctx)
      const order = find(state, id)
      if (order.status !== 'placed') throw new Error('That order isn’t waiting')
      order.status = 'baking'
    },

    ready (state, { id }, ctx) {
      staffOnly(ctx)
      const order = find(state, id)
      if (order.status !== 'baking') throw new Error('That order isn’t in the oven')
      order.status = 'ready'
      order.readyAt = ctx.at
      // An alarm: runs on its own later, even if nobody has the page open.
      ctx.schedule(ctx.at + LATE_AFTER, 'late', { id }, 'late:' + id)
    },

    pickedUp (state, { id }, ctx) {
      staffOnly(ctx)
      const order = find(state, id)
      if (order.status !== 'ready') throw new Error('That order isn’t ready')
      order.status = 'done'
      order.late = false
      ctx.cancel('late:' + id)
    },

    cancel (state, { id }, ctx) {
      const order = find(state, id)
      const own = ctx.caller !== null && order.by === ctx.caller
      if (!isStaff(ctx) && !own) throw new Error('Only the bakery staff can do that')
      if (order.status === 'done' || order.status === 'cancelled') throw new Error('That order is finished')
      order.status = 'cancelled'
      ctx.cancel('late:' + id)
    },

    // Run by the alarm set in ready().
    late (state, { id }, ctx) {
      if (!ctx.alarm) throw new Error('Only the bakery’s timer can do that')
      const order = state.orders.find(o => o.id === id)
      if (order && order.status === 'ready') order.late = true
    },

    // Clear finished orders away.
    tidy (state, args, ctx) {
      staffOnly(ctx)
      state.orders = state.orders.filter(o => o.status !== 'done' && o.status !== 'cancelled')
    },

    // The menu and the sign on the door.
    setOpen (state, { open }, ctx) {
      staffOnly(ctx)
      state.open = !!open
    },

    addItem (state, args, ctx) {
      staffOnly(ctx)
      const name = text(args.name, 40)
      const price = Math.round(Number(args.price) * 100) / 100
      if (!name) throw new Error('Name the item')
      if (!(price >= 0)) throw new Error('Give it a price')
      if (state.menu.some(m => m.name === name)) throw new Error('That’s already on the menu')
      state.menu.push({ name, price, soldOut: false })
    },

    removeItem (state, { name }, ctx) {
      staffOnly(ctx)
      state.menu = state.menu.filter(m => m.name !== name)
    },

    soldOut (state, { name, soldOut }, ctx) {
      staffOnly(ctx)
      const item = state.menu.find(m => m.name === name)
      if (!item) throw new Error('No such item')
      item.soldOut = !!soldOut
    }
  },

  // What a page reads. Customers see the menu and the orders, but not which Device placed them.
  view (state, ctx) {
    if (ctx.caller) return { ...state, staff: true }
    return { ...state, staff: false, orders: state.orders.map(({ by, ...o }) => o) }
  }
}
