import type { APIRoute } from "astro"
import { type Lang } from "@/i18n/ui"
import { localizePath, useTranslations as translator } from "@/i18n/utils"
import { caseStudies } from "@/lib/case-studies"
import { guidePath, guides, guidesPath } from "@/lib/guides"
import { pages } from "@/lib/pages"
import {
  company,
  companyAddress,
  email,
  instagramUrl,
  whatsappDisplay,
} from "@/lib/contact"
import { sectorPath, sectors } from "@/lib/sectors"
import { cityPath, team } from "@/lib/team"

// /llms.txt (llmstxt.org): a plain summary of the site for AI assistants and
// AI search, built from the same pages table and copy as the site itself
export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin ?? "https://www.kaizencode.es"
  const link = (lang: Lang, path: string) =>
    `${origin}${localizePath(lang, path)}`
  const services = ["/diseno-web/", "/tiendas-online/", "/automatizacion-ia/"]

  const section = (lang: Lang) => {
    const t = translator(lang)
    const en = lang === "en"
    const page = (path: string) => {
      const { title, description } = pages[path]!
      return `- [${t(title).replace(/ \| Kaizencode$/, "")}](${link(lang, path)}): ${t(description)}`
    }
    return [
      `## ${en ? "Services" : "Servicios"}`,
      "",
      page("/"),
      ...services.map(page),
      "",
      `## ${en ? "Web design by sector" : "Diseño web por sector"}`,
      "",
      ...sectors.map((sector) => page(sectorPath(sector))),
      "",
      `## ${en ? "Guides" : "Guías"}`,
      "",
      page(guidesPath),
      ...guides.map((guide) => page(guidePath(guide))),
      "",
      `## ${en ? "Case studies" : "Casos de estudio"}`,
      "",
      ...Object.keys(caseStudies).map((slug) => page(`/proyectos/${slug}/`)),
      "",
      "## Legal",
      "",
      page("/aviso-legal/"),
      page("/privacidad/"),
      "",
      `## ${en ? "Team" : "Equipo"}`,
      "",
      ...team.map(
        ({ nameKey, roleKey, city, linkedin }) =>
          `- ${t(nameKey)} (${t(`city.${city}`)}): ${t(roleKey)}. ${linkedin}`
      ),
      "",
      `## ${en ? "Frequently asked questions" : "Preguntas frecuentes"}`,
      "",
      ...(["price", "code", "maintenance", "remote"] as const).flatMap((id) => [
        `- ${t(`faq.${id}.q`)} ${t(`faq.${id}.a`)}`,
      ]),
    ]
  }

  const es = translator("es")
  const body = [
    "# Kaizencode",
    "",
    `> ${es("site.description")}`,
    "",
    "Kaizencode es un estudio de software y e-commerce de España con tres socios desarrolladores en Cuenca, Valencia y Málaga. Hace webs, tiendas online (Shopify y a medida), apps para iPhone y automatizaciones con IA y n8n. Kaizencode is a Spanish software and e-commerce studio; the site is in Spanish and English.",
    "",
    "- Web: https://www.kaizencode.es/ (español), https://www.kaizencode.es/en/ (English)",
    `- Email: ${email}`,
    `- WhatsApp: ${whatsappDisplay}`,
    `- ${company.legalName}, NIF ${company.taxId}, ${companyAddress}`,
    `- Instagram: ${instagramUrl}`,
    "",
    "## Ciudades",
    "",
    ...team.map(({ city }) => {
      const { title, description } = pages[cityPath(city)]!
      return `- [${es(title).replace(/ \| Kaizencode$/, "")}](${origin}${cityPath(city)}): ${es(description)}`
    }),
    "",
    "# Español",
    "",
    ...section("es"),
    "",
    "# English",
    "",
    ...section("en"),
    "",
  ].join("\n")

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
