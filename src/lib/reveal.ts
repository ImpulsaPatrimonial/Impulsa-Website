type Cb = () => void
const pending = new Map<Element, Cb>()
let io: IntersectionObserver | null = null
let tailBound = false

function flushAll() {
  pending.forEach((cb) => cb())
  pending.clear()
}

function onScrollTail() {
  const d = document.documentElement
  if (window.innerHeight + window.scrollY >= d.scrollHeight - 4) flushAll()
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function observeReveal(el: Element, cb: Cb) {
  if (!('IntersectionObserver' in window)) {
    cb()
    return () => {}
  }
  if (!io) {
    io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          pending.get(e.target)?.()
          pending.delete(e.target)
          io?.unobserve(e.target)
        }),
      { rootMargin: '0px 0px 64px 0px', threshold: 0 },
    )
  }
  if (!tailBound) {
    window.addEventListener('scroll', onScrollTail, { passive: true })
    tailBound = true
  }
  pending.set(el, cb)
  io.observe(el)
  return () => {
    pending.delete(el)
    io?.unobserve(el)
  }
}
