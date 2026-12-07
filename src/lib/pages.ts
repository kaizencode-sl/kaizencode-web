import { caseStudies, type CaseStudySlug } from "@/lib/case-studies"
import { guidePath, guides, guidesPath, type Guide } from "@/lib/guides"
import { sectorPath, sectors, type Sector } from "@/lib/sectors"
import { cities, type City } from "@/lib/team"
import type { UiKey } from "@/i18n/ui"

// Every page of the site, keyed by its Spanish path. Spanish lives at the
// root, English under /en/ (see localizePath); city pages are Spanish-only.
export type Page = {
  title: UiKey
  description: UiKey
  city?: City
  sector?: Sector
  guide?: Guide
  slug?: CaseStudySlug
  legal?: LegalPage
}
export type LegalPage = "notice" | "privacy"
export const pages: Record<string, Page> = {
  "/": { title: "site.title", description: "site.description" },
  "/diseno-web/": {
    title: "webdesign.title",
    description: "webdesign.description",
  },
  "/automatizacion-ia/": {
    title: "automation.title",
    description: "automation.description",
  },
  "/tiendas-online/": {
    title: "ecommerce.title",
    description: "ecommerce.description",
  },
  ...Object.fromEntries(
    sectors.map((sector) => [
      sectorPath(sector),
      {
        title: `sector.${sector}.title`,
        description: `sector.${sector}.description`,
        sector,
      },
    ])
  ),
  [guidesPath]: { title: "guides.title", description: "guides.description" },
  ...Object.fromEntries(
    guides.map((guide) => [
      guidePath(guide),
      {
        title: `guide.${guide}.title`,
        description: `guide.${guide}.description`,
        guide,
      },
    ])
  ),
  ...Object.fromEntries(
    cities.map((city) => [
      `/desarrollo-software-${city}/`,
      {
        title: `city.${city}.title`,
        description: `city.${city}.description`,
        city,
      },
    ])
  ),
  "/aviso-legal/": {
    title: "legal.notice.title",
    description: "legal.notice.description",
    legal: "notice",
  },
  "/privacidad/": {
    title: "legal.privacy.title",
    description: "legal.privacy.description",
    legal: "privacy",
  },
  ...Object.fromEntries(
    Object.entries(caseStudies).map(([slug, s]) => [
      `/proyectos/${slug}/`,
      { title: s.title, description: s.description, slug },
    ])
  ),
}
