import { toggleVariants } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

export interface LanguageLink {
  code: string
  label: string
  href: string
  current: boolean
}

// Real links, styled like shadcn's joined outline toggle group: switching
// language is navigation, so it works without JS and opens in a new tab
export function LanguageSelector({ links }: { links: LanguageLink[] }) {
  // Spanish-only pages (the city landings) have nothing to switch to
  if (links.length < 2) return null

  return (
    <div className="flex w-fit rounded-2xl">
      {links.map(({ code, label, href, current }) => (
        <a
          key={code}
          href={href}
          hrefLang={code}
          lang={code}
          aria-label={`${code.toUpperCase()} – ${label}`}
          aria-current={current ? "page" : undefined}
          className={cn(
            toggleVariants({ variant: "outline", size: "sm" }),
            "relative rounded-none px-2 font-mono text-xs no-underline not-first:border-l-0 after:absolute after:inset-x-0 after:-inset-y-2 first:rounded-l-2xl last:rounded-r-2xl focus-visible:z-10 aria-[current=page]:bg-muted"
          )}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  )
}
