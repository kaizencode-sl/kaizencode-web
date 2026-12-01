export const sectors = [
  "restaurantes",
  "academias",
  "farmacias",
  "talleres",
] as const

export type Sector = (typeof sectors)[number]

// Sector landing pages live at /diseno-web-<sector>/ in Spanish and
// /en/web-design-<english-slug>/ in English (see englishSlugs in i18n/utils.ts)
export const sectorPath = (sector: Sector) => `/diseno-web-${sector}/`
