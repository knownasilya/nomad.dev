var createDriveButton = document.querySelector('.create-drive')
// Files that aren't text (wasm, databases, images) are copied as base64, so no byte changes.
var BINARY_FILE = /\.(wasm|sqlite3?|db|png|jpe?g|gif|webp|ico|glb|bin|woff2?|pdf|zip)$/i
function toBase64 (buf) {
  var bytes = new Uint8Array(buf)
  var s = ''
  for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
  return btoa(s)
}
if (typeof nomad !== 'undefined' && typeof nomad.fs !== 'undefined') {
  createDriveButton.textContent = 'Create Drive From This Template'
  createDriveButton.addEventListener('click', async (e) => {
    createDriveButton.disabled = true
    createDriveButton.textContent = 'Creating…'
    try {
      // ADR-0010: every drive is an Autobase. `TEMPLATE_DRIVE_TYPE === 'autobase'` means the
      // template wants a collaborative (multi-writer) drive, so create it unlocked; otherwise a
      // locked / single-writer drive. Both return a scoped nomad.fs drive handle.
      var drive
      if (window.TEMPLATE_DRIVE_TYPE === 'autobase') {
        drive = await nomad.fs.createCollaborativeDrive({ title: TEMPLATE_TITLE, collaborative: true })
      } else {
        drive = await nomad.fs.createDrive({ title: TEMPLATE_TITLE })
      }
      for (let path of TEMPLATE_FILES) {
        try {
          let binary = BINARY_FILE.test(path)
          let v = await fetch(TEMPLATE_ROOT + path).then(res => {
            if (!res.ok) throw new Error('HTTP ' + res.status)
            return binary ? res.arrayBuffer() : res.text()
          })
          if (binary) await drive.writeFile(path, toBase64(v), 'base64')
          else await drive.writeFile(path, v)
        } catch (e) {
          console.warn('[template] failed to write', path, e)
        }
      }
      window.open(drive.url)
    } finally {
      createDriveButton.disabled = false
      createDriveButton.textContent = 'Create Drive From This Template'
    }
  })
} else {
  createDriveButton.textContent = 'Get Nomad to Create This Site'
  createDriveButton.addEventListener('click', e => {
    window.open('/docs/api/getting-started-with-nomad/')
  })
}
