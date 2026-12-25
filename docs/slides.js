// The slides with the keyboard: the right arrow goes to the next one, the left arrow goes back. On every other page this does nothing.
document.addEventListener('keydown', event => {
  const slides = [...document.querySelectorAll('a.slide')], step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
  if (!slides.length || !step || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.activeElement?.shadowRoot || event.target.closest?.('input, textarea, select, dialog')) return
  // The one that is on the screen now: the last one that begins above the middle.
  const here = slides.indexOf(document.activeElement) >= 0 ? slides.indexOf(document.activeElement) : slides.findLastIndex(slide => slide.getBoundingClientRect().top < innerHeight / 2)
  const next = slides[here + step]
  if (!next) return
  event.preventDefault()
  next.focus({ preventScroll: true })
  next.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
})
