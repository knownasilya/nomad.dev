// Opens the TV code in this page's address in Nomad. The code never leaves the page.
const code = location.hash.slice(1).toUpperCase().replace(/[^A-Z0-9]/g, '')
const ok = /^[A-HJ-NP-Z2-9]{12}$/.test(code)
document.getElementById(ok ? 'link' : 'problem').hidden = false
if (ok) {
  document.getElementById('code').textContent = code.replace(/(.{4})(?=.)/g, '$1-')
  document.getElementById('open').href = 'nomad-tv:' + code
}
