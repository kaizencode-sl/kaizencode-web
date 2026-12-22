import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import Lenis from "lenis"
import { createMac, STEP_P } from "./process-mac"
import { initHeroParticles } from "./hero-particles"

gsap.registerPlugin(ScrollTrigger, SplitText)

// No trigger here uses ScrollTrigger's once: true. It kills the trigger as it
// fires, and on a page that loads already scrolled (a reload, or Back) that
// happens while GSAP is walking its list of triggers: it throws, and whatever
// was still to be set up stays hidden. A tween plays only once anyway

// Under the 4rem sticky header
const STACK_TOP = "top 64px"
// Seconds scrubbed animations take to catch up with the scroll. Kept short:
// it stacks on Lenis's own lag, and touch has no Lenis, so it needs less
const SCRUB = matchMedia("(hover: none)").matches ? 0.25 : 0.5

const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789{}<>/=+*"

// The statement deciphers itself, left to right, once it comes into view: it
// plays on its own, the reader only has to arrive. Mono glyphs all have one
// width, so the lines never reflow.
function animateStatement() {
  const el = document.querySelector<HTMLElement>("[data-scramble]")
  const track = el?.closest("[data-scramble-track]")
  if (!el || !track) return
  const text = el.textContent ?? ""
  let last = -1
  const render = (progress: number) => {
    const shown = Math.floor(progress * text.length)
    // Rewriting huge type is a full layout: only when a character resolves
    if (shown === last) return
    last = shown
    el.textContent =
      text.slice(0, shown) +
      text
        .slice(shown)
        .replace(/\S/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
  }
  render(0)
  const state = { progress: 0 }
  gsap.to(state, {
    progress: 1,
    duration: 1.8,
    ease: "power1.inOut",
    onUpdate: () => render(state.progress),
    scrollTrigger: { trigger: track, start: "top 60%" },
  })
  return () => void (el.textContent = text)
}

// Display titles whose letters arrive one by one, once
function animateCharTitles() {
  gsap.utils.toArray<HTMLElement>("[data-title-chars]").forEach((title) => {
    // Letters don't depend on the line breaks, so one split is enough
    gsap.from(SplitText.create(title, { type: "words,chars" }).chars, {
      y: 56,
      opacity: 0,
      rotate: 6,
      duration: 0.8,
      stagger: 0.025,
      ease: "power3.out",
      scrollTrigger: { trigger: title, start: "top 85%" },
    })
  })
}

// Rows that draw their hairline and raise their cells, once each
function animateRows(track: HTMLElement) {
  gsap.utils
    .toArray<HTMLElement>("[data-process-step]", track)
    .forEach((step) => {
      gsap
        .timeline({
          scrollTrigger: { trigger: step, start: "top 88%" },
        })
        .from(step.querySelector("[data-process-line]"), {
          scaleX: 0,
          duration: 1.1,
          ease: "power3.inOut",
        })
        .from(
          step.querySelectorAll("[data-process-cell]"),
          {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            // A leftover transform would box in the row's stretched link
            clearProps: "transform",
          },
          0.2
        )
    })
}

// The process (src/components/custom/process-steps.astro): the scroll through
// its track runs the whole scene, as on the Wine landing. The MacBook comes
// into the stuck stage shut, its lid opens as it starts to
// stick until the screen lights up, then the four steps play on the screen,
// about a third of a screen of scroll each, under their own caption. With reduced motion
// nothing scrubs: it is open and shows each step settled
function initProcess() {
  document
    .querySelectorAll<HTMLElement>("[data-process-track]")
    .forEach((track) => {
      const paint = createMac(track)
      if (!paint) return
      const captions = [
        ...track.querySelectorAll<HTMLElement>("[data-process-step]"),
      ]
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches
      const part = (t: number, a: number, b: number) =>
        Math.min(1, Math.max(0, (t - a) / (b - a)))
      let active = -2
      const render = (t: number) => {
        const p = part(t, 0.2, 0.96) * 4
        const step = Math.min(3, Math.floor(p))
        if (step !== active) {
          active = step
          captions.forEach((c, n) =>
            c.toggleAttribute("data-active", n === step)
          )
        }
        if (still) paint(STEP_P[step], 1)
        else paint(p, part(t, 0, 0.18))
      }
      const range = { trigger: track, start: STACK_TOP, end: "bottom bottom" }
      if (still) {
        ScrollTrigger.create({
          ...range,
          onUpdate: (st) => render(st.progress),
        })
        render(0)
        return
      }
      const state = { t: 0 }
      gsap.to(state, {
        t: 1,
        ease: "none",
        onUpdate: () => render(state.t),
        scrollTrigger: { ...range, scrub: SCRUB },
      })
      render(0)
    })
}

// Wide type that travels with the scroll: the marquee, the team's names and
// the closing panel growing to fill the screen
function animateTravellingType() {
  gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((line) => {
    gsap.to(line, {
      x: () => -window.innerWidth * 0.8,
      ease: "none",
      scrollTrigger: {
        trigger: line.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: SCRUB,
        invalidateOnRefresh: true,
      },
    })
  })
  // The team map (src/components/custom/team-map.astro): the dots light up
  // in a wave out from the three cities and the arcs between them draw
  // themselves. Without motion the CSS defaults show it all lit
  gsap.utils.toArray<HTMLElement>("[data-team-map]").forEach((map) => {
    gsap.fromTo(
      map,
      { "--r": 0, "--draw": 0 },
      {
        "--r": 1.15,
        "--draw": 1,
        ease: "none",
        scrollTrigger: {
          trigger: map,
          start: "top 85%",
          end: "bottom 60%",
          scrub: SCRUB,
        },
      }
    )
  })
  // The closing panel rises as a dome from the bottom edge until it fills the
  // screen (140% reaches the far corners even on a tall phone)
  gsap.utils.toArray<HTMLElement>("[data-close]").forEach((panel) => {
    gsap.fromTo(
      panel,
      { clipPath: "circle(18% at 50% 100%)" },
      {
        clipPath: "circle(140% at 50% 100%)",
        ease: "none",
        scrollTrigger: {
          trigger: panel.parentElement,
          start: "top bottom",
          end: STACK_TOP,
          scrub: SCRUB,
        },
      }
    )
  })
}

// The project index: the sticky screenshot follows the row in use, and is
// decoded ahead so changing rows never shows an empty frame.
function initProjectIndex() {
  const work = document.querySelector<HTMLElement>("[data-work]")
  if (!work) return
  const shots = work.querySelectorAll<HTMLImageElement>("[data-work-shot]")
  ScrollTrigger.create({
    trigger: work,
    start: "top 300%",
    onEnter: () =>
      shots.forEach((shot) => {
        shot.loading = "eager"
        shot.decode().catch(() => {})
      }),
  })
  work.querySelectorAll<HTMLElement>("[data-work-row]").forEach((row) => {
    const show = () =>
      shots.forEach((shot) =>
        shot.toggleAttribute(
          "data-active",
          shot.dataset.workShot === row.dataset.workRow
        )
      )
    row.addEventListener("pointerenter", show)
    row.addEventListener("focusin", show)
  })
}

// No hover on touch: the row crossing the middle of the screen lights up
function lightRowsOnTouch() {
  gsap.utils.toArray<HTMLElement>("[data-work-row]").forEach((row) => {
    ScrollTrigger.create({
      trigger: row,
      start: "top 60%",
      end: "bottom 40%",
      onToggle: ({ isActive }) => row.toggleAttribute("data-lit", isActive),
    })
  })
  return () =>
    document
      .querySelectorAll("[data-lit]")
      .forEach((row) => row.removeAttribute("data-lit"))
}

// The screenshot opens once, as the rows draw themselves in
function animateProjectIndex() {
  const preview = document.querySelector("[data-work-preview]")
  if (preview) {
    gsap.from(preview, {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.2,
      ease: "power3.inOut",
      scrollTrigger: { trigger: preview, start: "top 80%" },
    })
  }
  const work = document.querySelector<HTMLElement>("[data-work]")
  if (work) animateRows(work)
}

// The services stack. Stacking itself is CSS sticky; this only adds the motion,
// all tied to scroll: each panel's title rises out of a mask as it arrives, and
// the panel it covers shrinks back and darkens.
function animateServicesStack() {
  const panels = gsap.utils.toArray<HTMLElement>("[data-stack-panel]")
  panels.forEach((panel, i) => {
    // Decoded ahead, like the project screenshots, so they never stall the scroll
    ScrollTrigger.create({
      trigger: panel,
      start: "top 300%",
      onEnter: () =>
        panel.querySelectorAll("img").forEach((image) => {
          image.loading = "eager"
          image.decode().catch(() => {})
        }),
    })
    const arrive = {
      trigger: panel,
      start: "top 85%",
      end: STACK_TOP,
      scrub: SCRUB,
    }
    SplitText.create(panel.querySelector("[data-stack-title]"), {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: arrive,
        }),
    })
    gsap.from(panel.querySelector("[data-stack-number]"), {
      yPercent: 60,
      ease: "power2.out",
      scrollTrigger: arrive,
    })
    gsap.from(panel.querySelector("[data-stack-rest]"), {
      y: 96,
      ease: "power2.out",
      scrollTrigger: arrive,
    })

    const next = panels[i + 1]
    if (!next) return
    const cover = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: next,
        start: "top bottom",
        end: STACK_TOP,
        scrub: SCRUB,
      },
    })
    cover
      .to(panel.querySelector("[data-stack-inner]"), { scale: 0.92 })
      .to(panel.querySelector("[data-stack-shade]"), { opacity: 0.55 }, 0)
  })
}

// The hero's figures roll in like an odometer: each digit becomes a reel of
// 0–9 twice over that spins up to it, the right-hand reels longest. The
// markup keeps the plain figure, so crawlers and reduced motion read "10+"
function rollOdometers() {
  const figures = document.querySelectorAll<HTMLElement>("[data-odometer]")
  figures.forEach((el, n) => {
    const value = el.textContent?.trim() ?? ""
    const label = document.createElement("span")
    label.className = "sr-only"
    label.textContent = value
    const face = document.createElement("span")
    face.className = "odometer"
    face.setAttribute("aria-hidden", "true")
    const reels: HTMLElement[] = []
    for (const char of value) {
      const cell = document.createElement("span")
      if (/\d/.test(char)) {
        cell.className = "odometer-window"
        const reel = document.createElement("span")
        reel.className = "odometer-reel"
        reel.dataset.to = String(10 + Number(char))
        for (let i = 0; i < 20; i++) {
          const digit = document.createElement("span")
          digit.textContent = String(i % 10)
          reel.append(digit)
        }
        cell.append(reel)
        reels.push(reel)
      } else {
        cell.textContent = char
      }
      face.append(cell)
    }
    el.replaceChildren(label, face)
    gsap.fromTo(
      reels,
      { yPercent: 0 },
      {
        yPercent: (_i: number, reel: HTMLElement) =>
          (-100 * Number(reel.dataset.to)) / 20,
        duration: (i) => 1.6 + i * 0.35,
        delay: 0.6 + n * 0.12,
        ease: "power4.out",
      }
    )
  })
  return () =>
    figures.forEach((el) => {
      el.textContent = el.querySelector(".sr-only")?.textContent ?? ""
    })
}

// Scroll and data animations, driven by the markup (the page entrance,
// .stars-in / .header-in / .blur-in / .hero-in, is CSS in src/styles/global.css):
//   .reveal      each block fades and rises into place as it enters, on load
//                or scroll (hidden from first paint by the .js rule in CSS)
//   [data-stagger]  its cards rise one by one instead of as one block
//   [data-odometer]  "10+" rolls in, see rollOdometers
//   [data-work]    the projects, see animateProjectIndex
//   [data-stack-panel]  the services stack, see animateServicesStack
//   Lenis        eased wheel scrolling; touch keeps native scrolling
//   --scroll-progress  0..1 on <html>, the header bar's scaleX (not
//                motion-gated: it reports position, it does not animate)
// Everything is visible without JS; with reduced motion nothing animates.
export function initAnimations() {
  // Tells the failsafe in layouts/main.astro that the reveals are running
  document.documentElement.dataset.reveal = "on"
  const mm = gsap.matchMedia()
  // The hero's word made of stars, first since it is the first thing seen
  mm.add("(prefers-reduced-motion: no-preference)", () => initHeroParticles())

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Wheel only. Lenis writes instant scroll positions, so html's
    // scroll-smooth still animates anchors and back-to-top natively
    const lenis = new Lenis({
      autoRaf: false,
      allowNestedScroll: true,
      lerp: 0.14,
    })
    lenis.on("scroll", ScrollTrigger.update)
    // Not Lenis's own lenis-scrolling class: it can stay on with the page still
    const root = document.documentElement
    lenis.on("scroll", ({ velocity }) => {
      root.toggleAttribute("data-page-moving", Math.abs(velocity) > 0.01)
    })
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Every block of a .reveal section (and each card of a [data-stagger]
    // grid) rises into place once it enters, in a stagger with whatever
    // enters alongside it. Blocks already on screen at load play right after
    // the hero's CSS entrance. CSS transitions (Card's transition-all) are
    // paused meanwhile so they don't fight the tween
    const blocks = gsap.utils.toArray<HTMLElement>(
      ".reveal > :not([data-stagger]), [data-stagger] > *"
    )
    const loadedAt = performance.now()
    const shown = new Set<Element>()
    gsap.set(blocks, { y: 48, scale: 0.98, transition: "none" })
    ScrollTrigger.batch(blocks, {
      start: "top bottom-=60",
      onEnter: (entered) => {
        const batch = entered.filter((block) => !shown.has(block))
        if (!batch.length) return
        batch.forEach((block) => shown.add(block))
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
          delay: performance.now() - loadedAt < 500 ? 0.5 : 0,
          clearProps: "transition",
        })
      },
    })

    const restoreOdometers = rollOdometers()

    return () => {
      restoreOdometers()
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      root.removeAttribute("data-page-moving")
      lenis.destroy()
    }
  })

  gsap.fromTo(
    document.documentElement,
    { "--scroll-progress": 0 },
    {
      "--scroll-progress": 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    }
  )

  // Everything below the fold is set up afterwards, one piece per task, so
  // the first screen isn't held behind one long task (each SplitText and
  // ScrollTrigger measures the layout). Nothing here is on screen at load
  const motion = "(prefers-reduced-motion: no-preference)"
  const later = [
    () => mm.add(motion, animateServicesStack),
    () => mm.add(motion, animateTravellingType),
    initProjectIndex,
    () => mm.add(motion, animateProjectIndex),
    () => mm.add("(hover: none)", lightRowsOnTouch),
    initProcess,
    () => mm.add(motion, animateCharTitles),
    () =>
      mm.add(motion, () =>
        gsap.utils.toArray<HTMLElement>("[data-rows]").forEach(animateRows)
      ),
    () => mm.add(motion, animateStatement),
  ]
  let cancelled = false
  const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0))
  void (async () => {
    for (const step of later) {
      await nextTask()
      if (cancelled) return
      step()
    }
    // Webfonts change heights after first layout
    await document.fonts.ready
    if (cancelled) return
    ScrollTrigger.refresh()
    // After a ClientRouter swap the browser's own hash scroll runs before
    // reveal/layout settles, so land on the target once it's stable
    // By id, not as a selector: "#a=1" is a valid hash but not a selector
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
  })()

  return () => {
    cancelled = true
    mm.revert()
    ScrollTrigger.getAll().forEach((t) => t.kill())
  }
}
