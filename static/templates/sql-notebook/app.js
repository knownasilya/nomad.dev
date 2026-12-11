// SQL Notebook: SQLite (sql.js, compiled to WebAssembly) running in the page, on a database file
// kept in this drive. Queries are saved in /notebook.json. A query that changes the database
// writes the whole file back to the drive, so it syncs like any other file.

const NOTEBOOK = '/notebook.json'
const DATA = '/data'
const SQL_FILE = /\.(sqlite3?|db)$/i

const $ = (sel) => document.querySelector(sel)
const statusEl = $('#status')
const dbSelect = $('#db')

let SQL // the sql.js module
let db // the open database
let dbPath = new URLSearchParams(location.search).get('db') || `${DATA}/garden.sqlite`
let cells = []
let writable = false

function setStatus (text, kind = '') {
  statusEl.textContent = text
  statusEl.className = `status ${kind}`
}

// Bytes move to and from nomad.fs as base64, which every Nomad reads and writes the same way.
function toBase64 (bytes) {
  let s = ''
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
  return btoa(s)
}
function fromBase64 (b64) {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
}

async function readBytes (path) {
  try {
    return fromBase64(await nomad.fs.readFile(path, 'base64'))
  } catch (e) {
    const res = await fetch(path, { cache: 'no-store' })
    if (!res.ok) throw new Error(`can't read ${path}`)
    return new Uint8Array(await res.arrayBuffer())
  }
}

async function listDatabases () {
  const names = await nomad.fs.readdir(DATA).catch(() => [])
  const paths = names.filter((n) => SQL_FILE.test(n)).map((n) => `${DATA}/${n}`)
  if (!paths.includes(dbPath)) paths.unshift(dbPath)
  dbSelect.replaceChildren(...paths.map((p) => new Option(p.slice(DATA.length + 1), p, false, p === dbPath)))
}

async function openDatabase (path) {
  dbPath = path
  $('#db-path').textContent = path
  history.replaceState(null, '', path === `${DATA}/garden.sqlite` ? location.pathname : `?db=${encodeURIComponent(path)}`)
  try {
    db = new SQL.Database(await readBytes(path))
  } catch (e) {
    db = new SQL.Database()
  }
  renderTables()
  for (const cell of cells) cell.result = null
  renderCells()
  setStatus(writable ? `Opened ${path}` : 'Read-only: changes stay in this tab', writable ? '' : 'warn')
}

async function saveDatabase () {
  if (!writable) return
  setStatus('Saving…')
  try {
    await nomad.fs.mkdir(DATA).catch(() => {})
    await nomad.fs.writeFile(dbPath, toBase64(db.export()), 'base64')
    setStatus(`Saved to ${dbPath}`, 'ok')
  } catch (e) {
    setStatus(`Not saved: ${e.message}`, 'warn')
  }
}

let saveCellsTimer
function saveCells () {
  if (!writable) return
  clearTimeout(saveCellsTimer)
  saveCellsTimer = setTimeout(() => {
    const json = JSON.stringify(cells.map(({ title, sql }) => ({ title, sql })), null, 2)
    nomad.fs.writeFile(NOTEBOOK, json).catch((e) => setStatus(`Couldn't save the queries: ${e.message}`, 'warn'))
  }, 600)
}

function renderTables () {
  const box = $('#tables')
  const res = db.exec("SELECT name FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name")
  const names = res[0] ? res[0].values.map((r) => r[0]) : []
  if (!names.length) {
    box.innerHTML = '<p class="about">No tables yet. Try <code>CREATE TABLE</code> in a query.</p>'
    return
  }
  box.replaceChildren(...names.map((name) => {
    const cols = db.exec(`PRAGMA table_info(${JSON.stringify(name)})`)[0]?.values || []
    const count = db.exec(`SELECT count(*) FROM ${JSON.stringify(name)}`)[0].values[0][0]
    const el = document.createElement('div')
    el.className = 'table'
    const btn = document.createElement('button')
    btn.title = `Add a query that shows ${name}`
    btn.innerHTML = `<b></b><span>${count} rows</span>`
    btn.querySelector('b').textContent = name
    btn.onclick = () => addCell({ title: name, sql: `SELECT * FROM ${name} LIMIT 100;` }, true)
    const ul = document.createElement('ul')
    for (const c of cols) {
      const li = document.createElement('li')
      li.append(c[1], Object.assign(document.createElement('code'), { textContent: (c[2] || '').toLowerCase() }))
      ul.append(li)
    }
    el.append(btn, ul)
    return el
  }))
}

const TRASH = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>'

function renderCells () {
  $('#cells').replaceChildren(...cells.map(renderCell))
}

function renderCell (cell) {
  const el = document.createElement('section')
  el.className = 'cell'
  el.innerHTML = `
    <div class="cell-head">
      <input aria-label="Query name" placeholder="Name this query" />
      <button class="icon-btn" title="Remove this query" aria-label="Remove this query">${TRASH}</button>
    </div>
    <textarea aria-label="SQL" spellcheck="false"></textarea>
    <div class="cell-foot">
      <button class="btn primary">Run</button>
      <kbd>Ctrl + Enter</kbd>
    </div>
    <div class="result"></div>`
  const [title, sql, result] = [el.querySelector('input'), el.querySelector('textarea'), el.querySelector('.result')]
  title.value = cell.title || ''
  sql.value = cell.sql || ''
  sql.rows = Math.max(3, sql.value.split('\n').length)
  title.oninput = () => { cell.title = title.value; saveCells() }
  sql.oninput = () => { cell.sql = sql.value; saveCells() }
  sql.onkeydown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(cell, result) }
  }
  el.querySelector('.btn.primary').onclick = () => run(cell, result)
  el.querySelector('.icon-btn').onclick = () => {
    cells = cells.filter((c) => c !== cell)
    renderCells()
    saveCells()
  }
  if (cell.result) showResult(result, cell.result)
  return el
}

const CHANGES = /^\s*(insert|update|delete|replace|create|drop|alter|vacuum|reindex)\b/im

async function run (cell, out) {
  const started = performance.now()
  try {
    const sets = db.exec(cell.sql)
    const changed = db.getRowsModified()
    const ms = Math.max(1, Math.round(performance.now() - started))
    cell.result = { sets, changed, ms }
    showResult(out, cell.result)
    if (CHANGES.test(cell.sql)) {
      renderTables()
      await saveDatabase()
    }
  } catch (e) {
    cell.result = { error: e.message }
    showResult(out, cell.result)
  }
}

function showResult (out, { sets, changed, ms, error }) {
  out.replaceChildren()
  if (error) {
    out.append(Object.assign(document.createElement('div'), { className: 'err', textContent: error }))
    return
  }
  const last = sets[sets.length - 1]
  if (last) {
    const table = document.createElement('table')
    const head = table.createTHead().insertRow()
    const numeric = last.columns.map((c, i) => last.values.length > 0 && last.values.every((r) => r[i] === null || typeof r[i] === 'number'))
    last.columns.forEach((c, i) => head.append(Object.assign(document.createElement('th'), { textContent: c, className: numeric[i] ? 'num' : '' })))
    const body = table.createTBody()
    for (const row of last.values) {
      const tr = body.insertRow()
      for (const v of row) {
        const td = tr.insertCell()
        if (v === null) { td.className = 'null'; td.textContent = 'null' } else if (typeof v === 'number') { td.className = 'num'; td.textContent = String(v) } else if (v instanceof Uint8Array) { td.className = 'null'; td.textContent = `${v.length} bytes` } else td.textContent = v
      }
    }
    out.append(table)
  }
  const msg = last ? `${last.values.length} row${last.values.length === 1 ? '' : 's'} · ${ms} ms` : `${changed} row${changed === 1 ? '' : 's'} changed · ${ms} ms`
  out.append(Object.assign(document.createElement('div'), { className: 'msg', textContent: msg }))
}

function addCell (cell, runNow) {
  cells.push(cell)
  renderCells()
  saveCells()
  const el = $('#cells').lastElementChild
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  if (runNow) run(cell, el.querySelector('.result'))
  else el.querySelector('textarea').focus()
}

$('#add').onclick = () => addCell({ title: '', sql: '' })
dbSelect.onchange = () => openDatabase(dbSelect.value)

$('#new-db').onclick = async () => {
  const name = prompt('Name the new database', 'my-data')
  if (!name) return
  const path = `${DATA}/${name.replace(/[^\w.-]+/g, '-').replace(SQL_FILE, '')}.sqlite`
  db = new SQL.Database()
  dbPath = path
  await saveDatabase()
  await listDatabases()
  await openDatabase(path)
}

$('#import-db').onclick = () => $('#file').click()
$('#file').onchange = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  const path = `${DATA}/${file.name.replace(/[^\w.-]+/g, '-')}`
  db = new SQL.Database(new Uint8Array(await file.arrayBuffer()))
  dbPath = path
  await saveDatabase()
  await listDatabases()
  await openDatabase(path)
}

async function start () {
  if (typeof nomad === 'undefined' || !nomad.fs) {
    document.body.innerHTML = '<p class="notice">Open this drive in <a href="https://nomad.pages.dev/">Nomad</a> to use it.</p>'
    return
  }
  const info = await nomad.fs.getInfo().catch(() => ({}))
  writable = !!info.writable
  if (info.title) { $('#title').textContent = info.title; document.title = info.title }
  for (const b of ['#new-db', '#import-db']) $(b).hidden = !writable
  try {
    cells = JSON.parse(await nomad.fs.readFile(NOTEBOOK, 'utf8'))
  } catch (e) {
    cells = []
  }
  SQL = await initSqlJs({ locateFile: () => '/lib/sql-wasm.wasm' })
  await listDatabases()
  await openDatabase(dbPath)
}

start().catch((e) => setStatus(e.message, 'warn'))
