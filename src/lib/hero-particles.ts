// The hero's "Kaizencode", made of the same stars as the sky behind it. On
// load the dots are scattered over the hero like stars and fly in, left to
// right, to make the word; the pointer pushes them aside like a liquid and
// they spring back; scrolling away dissolves the word back into stars.
//
// The real heading stays in the page for search engines and screen readers:
// only once the dots are ready does it turn transparent ([data-particles] in
// src/styles/global.css), so without JavaScript, or with reduced motion
// (the caller gates this on it), the plain text shows. A canvas draws the
// dots over the whole width of the screen, from the top of the page to the
// bottom of the hero, so no dot is cut off at the edge of the content column
// as it flies in, is pushed aside or drifts away; the dots keep coordinates
// relative to the hero section. The loop sleeps whenever nothing moves.

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  // Where it drifts to as the hero scrolls away, and when it sets off
  dx: number
  dy: number
  delay: number
  // The flight in: where it lies as a star, how far its path bows aside,
  // and whether it has landed (from then on the springs take over)
  sx: number
  sy: number
  bow: number
  landed: boolean
}

const REACH = 110 // px around the pointer that the dots shy away from
const PUSH = 5
const PULL = 0.055
const DAMP = 0.8
// The entrance: the stars hold still a moment, then each flies to its place
// in FLY ms, the word filling in from left to right over SWEEP ms
const HOLD = 300
const SWEEP = 850
const FLY = 1100
const inOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

export function initHeroParticles(): (() => void) | void {
  const heading = document.querySelector<HTMLElement>("[data-hero-word]")
  const section = heading?.closest<HTMLElement>("section")
  if (!heading || !section) return
  const word = heading.querySelector<HTMLElement>(".blur-in") ?? heading

  const canvas = document.createElement("canvas")
  canvas.setAttribute("aria-hidden", "true")
  canvas.className = "hero-particles"
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  section.prepend(canvas)
  // Hidden at once, so its own entrance never shows under the dots
  heading.dataset.particles = "on"

  let dots: Dot[] = []
  let size = 2
  let color = ""
  let width = 0
  let height = 0
  // The canvas reaches past the section by these amounts, left and up
  let left = 0
  let up = 0
  let fullWidth = 0
  let fullHeight = 0
  let born = 0
  let frame = 0
  let pointer = { x: -1e4, y: -1e4 }
  let gone = 0
  let disposed = false

  const readColor = () => (color = getComputedStyle(heading).color)

  // Draws the word as the page lays it out, off screen, and keeps one dot
  // for every few pixels of ink
  const build = (intro: boolean) => {
    const box = section.getBoundingClientRect()
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    width = box.width
    height = box.height
    left = box.left
    up = box.top + window.scrollY
    fullWidth = document.documentElement.clientWidth
    fullHeight = up + height
    canvas.style.left = `${-left}px`
    canvas.style.top = `${-up}px`
    canvas.style.width = `${fullWidth}px`
    canvas.style.height = `${fullHeight}px`
    canvas.width = Math.round(fullWidth * ratio)
    canvas.height = Math.round(fullHeight * ratio)
    // Drawn in the section's coordinates, shifted to where it sits
    ctx.setTransform(ratio, 0, 0, ratio, left * ratio, up * ratio)

    const style = getComputedStyle(word)
    const font = parseFloat(style.fontSize)
    const text = word.textContent?.trim() ?? ""
    const rect = word.getBoundingClientRect()
    const ink = document.createElement("canvas")
    ink.width = Math.ceil(width)
    ink.height = Math.ceil(height)
    const pen = ink.getContext("2d", { willReadFrequently: true })
    if (!pen || !text) return
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    if ("letterSpacing" in pen) pen.letterSpacing = style.letterSpacing
    pen.textBaseline = "alphabetic"
    const m = pen.measureText(text)
    const ascent = m.fontBoundingBoxAscent
    const descent = m.fontBoundingBoxDescent
    const top = rect.top - box.top + (rect.height - (ascent + descent)) / 2
    pen.fillText(text, rect.left - box.left, top + ascent)

    const gap = Math.max(3, Math.round(font / 40))
    size = gap * 0.42
    const pixels = pen.getImageData(0, 0, ink.width, ink.height).data
    const next: Dot[] = []
    for (let y = 0; y < ink.height; y += gap) {
      for (let x = 0; x < ink.width; x += gap) {
        if (pixels[(y * ink.width + x) * 4 + 3] < 128) continue
        // Off up and out from the middle of the word, as if blown away
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4
        const far = 120 + Math.random() * 380
        // As stars, anywhere on the first screen, edge to edge
        const sx = intro ? -left + Math.random() * fullWidth : x
        const sy = intro ? -up + Math.random() * fullHeight : y
        next.push({
          x: sx,
          y: sy,
          sx,
          sy,
          bow: (Math.random() - 0.5) * 0.5,
          landed: !intro,
          vx: 0,
          vy: 0,
          tx: x,
          ty: y,
          dx: Math.cos(angle) * far,
          dy: Math.sin(angle) * far,
          delay: intro ? HOLD + (x / width) * SWEEP + Math.random() * 300 : 0,
        })
      }
    }
    dots = next
    born = performance.now()
    readColor()
  }

  const tick = (now: number) => {
    frame = 0
    if (disposed) return
    const age = now - born
    const box = section.getBoundingClientRect()
    gone = Math.min(1, Math.max(0, -box.top / (box.height * 0.75)))
    const px = pointer.x - box.left
    const py = pointer.y - box.top
    let moving = false

    ctx.clearRect(-left, -up, fullWidth, fullHeight)
    ctx.fillStyle = color
    // Stars waiting to set off, and stars in flight: they brighten and
    // grow on the way, following a path that bows a little to one side
    ctx.globalAlpha = 0.6 * (1 - gone)
    ctx.beginPath()
    for (const d of dots) {
      if (d.landed) continue
      moving = true
      const u = Math.min(1, Math.max(0, (age - d.delay) / FLY))
      if (u >= 1) {
        d.landed = true
        d.x = d.tx
        d.y = d.ty
        continue
      }
      const e = inOut(u)
      const lx = d.tx - d.sx
      const ly = d.ty - d.sy
      const arc = Math.sin(Math.PI * e) * d.bow
      d.x = d.sx + lx * e - ly * arc
      d.y = d.sy + ly * e + lx * arc
      const r = size * (0.55 + 0.45 * e)
      ctx.moveTo(d.x + r, d.y)
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2)
    }
    ctx.fill()

    ctx.globalAlpha = 1 - gone
    ctx.beginPath()
    const ease = gone * gone * (3 - 2 * gone)
    for (const d of dots) {
      if (!d.landed) continue
      const tx = d.tx + d.dx * ease
      const ty = d.ty + d.dy * ease
      d.vx += (tx - d.x) * PULL
      d.vy += (ty - d.y) * PULL
      const ox = d.x - px
      const oy = d.y - py
      const near = ox * ox + oy * oy
      if (near < REACH * REACH && near > 0.01) {
        const dist = Math.sqrt(near)
        const force = (1 - dist / REACH) * PUSH
        d.vx += (ox / dist) * force
        d.vy += (oy / dist) * force
      }
      d.vx *= DAMP
      d.vy *= DAMP
      d.x += d.vx
      d.y += d.vy
      if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(tx - d.x) > 0.3)
        moving = true
      ctx.moveTo(d.x + size, d.y)
      ctx.arc(d.x, d.y, size, 0, Math.PI * 2)
    }
    ctx.fill()
    if (moving) wake()
  }
  const wake = () => {
    if (!frame && !disposed) frame = requestAnimationFrame(tick)
  }

  const onPointer = (event: PointerEvent) => {
    pointer = { x: event.clientX, y: event.clientY }
    wake()
  }
  const onLeave = () => {
    pointer = { x: -1e4, y: -1e4 }
    wake()
  }
  let resizeTimer = 0
  // Rebuilt only on a real change of size: the observer also reports once
  // as it starts, which would land every dot before the entrance plays
  const resize = new ResizeObserver(() => {
    const box = section.getBoundingClientRect()
    if (
      Math.abs(box.width - width) < 1 &&
      Math.abs(box.height - height) < 1 &&
      Math.abs(document.documentElement.clientWidth - fullWidth) < 1
    )
      return
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      build(false)
      wake()
    }, 150)
  })
  // The theme toggle flips the class on <html>; the dots follow the text
  const theme = new MutationObserver(() => {
    readColor()
    wake()
  })

  void document.fonts.ready.then(() => {
    if (disposed) return
    build(true)
    if (!dots.length) delete heading.dataset.particles
    window.addEventListener("pointermove", onPointer, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    window.addEventListener("scroll", wake, { passive: true })
    resize.observe(section)
    // The section stops growing at the column's width; the screen may not
    resize.observe(document.documentElement)
    theme.observe(document.documentElement, { attributeFilter: ["class"] })
    wake()
  })

  return () => {
    disposed = true
    cancelAnimationFrame(frame)
    clearTimeout(resizeTimer)
    window.removeEventListener("pointermove", onPointer)
    document.documentElement.removeEventListener("pointerleave", onLeave)
    window.removeEventListener("scroll", wake)
    resize.disconnect()
    theme.disconnect()
    canvas.remove()
    delete heading.dataset.particles
  }
}
