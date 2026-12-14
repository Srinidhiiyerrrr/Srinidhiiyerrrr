const theme = document.querySelector('.theme')
const preference = matchMedia('(prefers-color-scheme: dark)')
let manual
try { manual = localStorage.getItem('portfolio-theme') } catch { /* Storage can be disabled. */ }

function paint() {
  const dark = manual ? manual === 'dark' : preference.matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  theme.setAttribute('aria-pressed', String(dark))
}
paint()
theme.hidden = false
preference.addEventListener('change', paint)
theme.addEventListener('click', () => {
  manual = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('portfolio-theme', manual) } catch { /* Session only. */ }
  paint()
})

const detail = document.querySelector('dialog')
if (typeof detail.showModal === 'function') {
  for (const project of document.querySelectorAll('.project')) {
    project.setAttribute('aria-haspopup', 'dialog')
    project.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      detail.querySelector('#detail-title').textContent = project.querySelector('h3').textContent
      detail.querySelector('.detail-copy').replaceChildren(project.nextElementSibling.content.cloneNode(true))
      detail.querySelector('.detail-art').replaceChildren(project.querySelector('img').cloneNode())
      detail.querySelector('.repo').href = project.href
      detail.showModal()
      detail.scrollTop = 0
    })
  }
  detail.addEventListener('click', event => {
    if (event.target !== detail) return
    const box = detail.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) detail.close()
  })
}
