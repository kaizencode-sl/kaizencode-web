// Muted, looping videos without controls: they only download and play once
// they come near the screen, and pause again when they leave it. With
// reduced motion they never start, so the poster stays
export function setupLazyVideos() {
  const videos = document.querySelectorAll<HTMLVideoElement>(
    "video[data-lazy-autoplay]:not([data-lazy-bound])",
  )
  if (!videos.length) return
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement
        if (isIntersecting) video.play().catch(() => {})
        else video.pause()
      }
    },
    { rootMargin: "200px 0px" },
  )
  videos.forEach((video) => {
    // Several components may call this on the same page
    video.dataset.lazyBound = ""
    observer.observe(video)
  })
  document.addEventListener("astro:before-swap", () => observer.disconnect(), {
    once: true,
  })
}
