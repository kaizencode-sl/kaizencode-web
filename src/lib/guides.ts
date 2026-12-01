// Guides for business owners: answers to the questions clients ask before
// hiring a website, each linking to the services and case studies behind it
export const guides = [
  "cuanto-cuesta-una-pagina-web",
  "como-salir-en-google-maps",
  "ley-accesibilidad-web",
  "actualizar-web-desde-whatsapp",
] as const

export type Guide = (typeof guides)[number]

// Guides live at /guias/<slug>/ in Spanish and /en/guides/<english-slug>/ in
// English (see englishSlugs in i18n/utils.ts)
export const guidesPath = "/guias/"
export const guidePath = (guide: Guide) => `${guidesPath}${guide}/`

export const guideEnglishSlugs: Record<Guide, string> = {
  "cuanto-cuesta-una-pagina-web": "how-much-does-a-website-cost",
  "como-salir-en-google-maps": "how-to-show-up-on-google-maps",
  "ley-accesibilidad-web": "web-accessibility-law",
  "actualizar-web-desde-whatsapp": "update-your-website-from-whatsapp",
}

// Illustrations shown under a section's text (see components/custom/guide-visuals)
export type GuideVisual =
  | "cost-split"
  | "cost-ranges"
  | "maps-profile"
  | "maps-factors"
  | "a11y-timeline"
  | "a11y-contrast"
  | "update-flow"
  | "update-lasercom"

export type GuideSection = 1 | 2 | 3 | 4 | 5 | 6

export interface GuideMeta {
  // ISO date the guide was last reviewed, shown on the page and in its schema
  updated: string
  visuals: Partial<Record<GuideSection, GuideVisual>>
  // Sections whose list reads as a checklist to go through
  checklists?: GuideSection[]
  // Spanish paths of the pages this guide leads to
  related: string[]
}

export const guideMeta: Record<Guide, GuideMeta> = {
  "cuanto-cuesta-una-pagina-web": {
    updated: "2026-12-01",
    visuals: { 2: "cost-split", 3: "cost-ranges" },
    checklists: [5],
    related: ["/diseno-web/", "/tiendas-online/", "/proyectos/jovi/"],
  },
  "como-salir-en-google-maps": {
    updated: "2026-12-01",
    visuals: { 3: "maps-profile", 4: "maps-factors" },
    related: [
      "/diseno-web/",
      "/proyectos/lasercom/",
      "/diseno-web-restaurantes/",
    ],
  },
  "ley-accesibilidad-web": {
    updated: "2026-12-01",
    visuals: { 1: "a11y-timeline", 3: "a11y-contrast" },
    checklists: [5],
    related: ["/tiendas-online/", "/diseno-web/", "/proyectos/jovi/"],
  },
  "actualizar-web-desde-whatsapp": {
    updated: "2026-12-01",
    visuals: { 2: "update-flow", 4: "update-lasercom" },
    related: [
      "/automatizacion-ia/",
      "/proyectos/lasercom/",
      "/proyectos/albinana/",
    ],
  },
}
