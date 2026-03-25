function toggle(el) {
  const a = el.nextElementSibling
  const span = el.querySelector('span')
  a.classList.toggle('open')
  span.textContent = a.classList.contains('open') ? '−' : '+'
}
