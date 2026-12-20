// As dimensões físicas das folhas são controladas apenas pelo CSS de impressão.
const byId = (id) => document.getElementById(id)
const viewport = document.querySelector('main')
const book = byId('book')
const root = document.documentElement
const toolbar = document.querySelector('.toolbar')
let autoFit = true
let zoom = 100

function sizePreview(value) {
  zoom = Math.min(200, Math.max(25, Math.round(value)))
  root.style.setProperty('--zoom', zoom / 100)
  byId('percent').textContent = zoom + '%'
  byId('minus').disabled = zoom <= 25
  byId('plus').disabled = zoom >= 200
}
function fit() {
  root.style.setProperty('--total', book.offsetHeight + 1 + 'px')
  root.style.setProperty('--toolbar', toolbar.offsetHeight + 12 + 'px')
  if (!autoFit) return
  const style = getComputedStyle(viewport)
  const width = viewport.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
  sizePreview(Math.min(100, Math.floor((width / ((210 * 96) / 25.4)) * 100)))
}
function manualZoom(value) {
  autoFit = false
  const current = [...book.children].find((s) => s.getBoundingClientRect().bottom > toolbar.offsetHeight)
  const y = current?.getBoundingClientRect().top
  const scale = zoom
  sizePreview(value)
  if (current && window.scrollY > 0) {
    const top = current.getBoundingClientRect().top
    window.scrollBy(0, top - toolbar.offsetHeight - ((y - toolbar.offsetHeight) * zoom) / scale)
  }
}
byId('minus').onclick = () => manualZoom(zoom - 10)
byId('plus').onclick = () => manualZoom(zoom + 10)
byId('reset').onclick = () => manualZoom(100)
byId('fit').onclick = () => {
  autoFit = true
  fit()
}
byId('binding').onchange = (e) => {
  book.dataset.binding = e.target.value
}
byId('print').onclick = async () => {
  await document.fonts.ready
  await Promise.allSettled([...book.querySelectorAll('img, .dish image')].map((img) => img.decode?.()))
  window.print()
}
window.addEventListener('resize', fit)
window.addEventListener('pageshow', () => {
  book.dataset.binding = byId('binding').value
  fit()
})
fit()
