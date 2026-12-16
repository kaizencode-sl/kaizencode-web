// Drives the MacBook in "how we work" (src/components/custom/process-steps.astro)
// from two numbers: open, 0..1, the lid (the screen lights up as it
// finishes); and p, 0..4, how far through the four steps the story is. It only writes CSS custom properties (and the
// address as it types itself); src/styles/global.css turns them into the
// camera, the lid, the page filling in and each layer coming and going.

const clamp = (v: number) => Math.min(1, Math.max(0, v))
// 0 before a, 1 after b, eased out in between
const span = (p: number, a: number, b: number) =>
  1 - Math.pow(1 - clamp((p - a) / (b - a)), 3)
const smooth = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// The steps for reduced motion, which jumps from one settled step to the next
export const STEP_P = [0.8, 1.85, 2.9, 4]

export function createMac(root: HTMLElement) {
  const view = root.querySelector<HTMLElement>("[data-mac-view]")
  const mac = root.querySelector<HTMLElement>("[data-mac]")
  const screen = root.querySelector<HTMLElement>("[data-mac-screen]")
  const url = root.querySelector<HTMLElement>("[data-mac-url]")
  if (!view || !mac || !screen || !url) return null
  const address = url.textContent ?? ""
  const blocks = [...root.querySelectorAll<HTMLElement>("[data-mac-block]")]
  const checks = [...root.querySelectorAll<HTMLElement>("[data-mac-check]")]
  const layer: Record<string, HTMLElement> = {}
  root
    .querySelectorAll<HTMLElement>("[data-mac-layer]")
    .forEach((el) => (layer[el.dataset.macLayer ?? ""] = el))
  const show = (name: string, o: number) =>
    layer[name]?.style.setProperty("--o", o.toFixed(3))
  let typed = -1

  return (p: number, open: number) => {
    // Shut to begin with, a sliver over the front edge, it rises
    // slowly to face you, and the screen lights up over the last quarter
    mac.style.setProperty(
      "--lid",
      `${mix(-90, 0, smooth(clamp(open))).toFixed(2)}deg`
    )
    // Shut, all that shows of the lid is its edge on the base
    mac.style.setProperty("--shut", (1 - span(open, 0, 0.22)).toFixed(3))
    view.style.setProperty("--on", span(open, 0.72, 1).toFixed(4))

    // 1 · We talk
    const talk = 1 - span(p, 0.9, 1.05)
    show("talk1", span(p, 0.1, 0.3) * talk)
    show("talk2", span(p, 0.35, 0.55) * talk)
    show("call", span(p, 0.55, 0.7) * talk)
    // 2 · We propose: the card arrives, then ticks itself off
    show("proposal", span(p, 1.0, 1.2) * (1 - span(p, 1.9, 2.05)))
    checks.forEach((check, n) =>
      check.style.setProperty(
        "--k",
        span(p, 1.3 + n * 0.18, 1.42 + n * 0.18).toFixed(3)
      )
    )
    // 3 · We build: the sketch fills in block by block, under review
    const build = clamp((p - 2.0) / 0.85)
    blocks.forEach((block, n) =>
      block.style.setProperty(
        "--f",
        clamp(build * blocks.length - n).toFixed(3)
      )
    )
    const reviewing = 1 - span(p, 2.95, 3.1)
    show("preview", span(p, 2.0, 2.15) * reviewing)
    show("comment", span(p, 2.45, 2.65) * reviewing)
    // 4 · We launch: the address types itself, the colour arrives, it's live
    const letters = Math.round(span(p, 3.0, 3.4) * address.length)
    if (letters !== typed) {
      typed = letters
      url.textContent = address.slice(0, letters)
      url.parentElement!.style.opacity = letters ? "1" : "0"
    }
    show("draft", letters ? 0 : 1)
    screen.style.setProperty("--c", span(p, 3.3, 3.7).toFixed(3))
    show("live", span(p, 3.45, 3.6))
    show("result", span(p, 3.6, 3.85))
  }
}
