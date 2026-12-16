import type { UiKey } from "@/i18n/ui"

export type CaseStudySlug =
  | "centauro"
  | "jovi"
  | "albinana"
  | "agora"
  | "app-agora"
  | "lasercom"
  | "picon"

export interface CaseStudy {
  name: UiKey
  title: UiKey
  description: UiKey
  heading: UiKey
  intro: UiKey
  // Optional: projects without a public website (e.g. a private app) skip the visit button
  site?: string
  visit?: UiKey
  imageAlt?: UiKey
  // Values are translation keys, or plain text when the value isn't translated
  facts: { label: UiKey; value: UiKey | { text: string } }[]
  challenge: UiKey[]
  work: { title: UiKey; text: UiKey }[]
  // Optional headline figures, shown above the value list
  stats?: { value: string; label: UiKey }[]
  statsNote?: UiKey
  valueTitle: UiKey
  value: UiKey[]
  cta: { title: UiKey; text: UiKey; button: UiKey; subject: UiKey }
  // Optional gallery of phone screens: a looping video and screenshots under /projects/<slug>/
  screens?: {
    // Defaults to the app wording ("Inside the app", "test data")
    title?: UiKey
    note?: UiKey
    video?: { src: string; poster: string; label: UiKey }
    images: { src: string; alt: UiKey }[]
  }
  // Shows the interactive app demo (custom/app-demo.tsx) after the work section
  demo?: boolean
  // Optional links to the service pages this case study illustrates
  services?: { href: string; label: UiKey }[]
  // A real client review, quoted as published. `original` is the language it
  // was written in, so other languages say the quote is a translation
  testimonial?: {
    quote: UiKey
    author: string
    original: "en" | "es"
    rating: number
    source: UiKey
  }
}

// Case study pages live at /proyectos/<slug>/ (English: /en/projects/<slug>/)
export const caseStudyPath = (slug: CaseStudySlug) => `/proyectos/${slug}/`

export const caseStudies: Record<CaseStudySlug, CaseStudy> = {
  centauro: {
    name: "project.centauro",
    title: "case.centauro.title",
    description: "case.centauro.description",
    heading: "case.centauro.heading",
    intro: "case.centauro.intro",
    site: "https://shop.centauro.es/",
    visit: "case.visit",
    facts: [
      { label: "case.facts.client", value: "project.centauro" },
      { label: "case.facts.sector", value: "case.centauro.sector" },
      { label: "case.facts.location", value: { text: "Barcelona" } },
      { label: "case.facts.platform", value: { text: "SAP Commerce" } },
      { label: "case.facts.services", value: "case.centauro.services" },
      { label: "case.facts.since", value: "case.centauro.since" },
    ],
    challenge: ["case.centauro.challenge.1", "case.centauro.challenge.2"],
    work: [
      {
        title: "case.centauro.work.support.title",
        text: "case.centauro.work.support.text",
      },
      {
        title: "case.centauro.work.features.title",
        text: "case.centauro.work.features.text",
      },
      {
        title: "case.centauro.work.design.title",
        text: "case.centauro.work.design.text",
      },
    ],
    valueTitle: "case.value.title",
    value: [
      "case.centauro.value.1",
      "case.centauro.value.2",
      "case.centauro.value.3",
    ],
    cta: {
      title: "case.cta.title",
      text: "case.cta.text",
      button: "case.cta.button",
      subject: "case.cta.subject",
    },
    services: [{ href: "/tiendas-online/", label: "case.ecommerce.link" }],
  },
  jovi: {
    name: "project.jovi",
    title: "case.jovi.title",
    description: "case.jovi.description",
    heading: "case.jovi.heading",
    intro: "case.jovi.intro",
    site: "https://www.tabernajovi.es/",
    visit: "case.visit.web",
    facts: [
      { label: "case.facts.client", value: "project.jovi" },
      { label: "case.facts.sector", value: "case.jovi.sector" },
      { label: "case.facts.location", value: { text: "Cuenca" } },
      { label: "case.facts.platform", value: { text: "Astro" } },
      { label: "case.facts.services", value: "case.jovi.services" },
      { label: "case.facts.since", value: "case.jovi.since" },
    ],
    challenge: ["case.jovi.challenge.1", "case.jovi.challenge.2"],
    work: [
      {
        title: "case.jovi.work.design.title",
        text: "case.jovi.work.design.text",
      },
      {
        title: "case.jovi.work.menu.title",
        text: "case.jovi.work.menu.text",
      },
      {
        title: "case.jovi.work.seo.title",
        text: "case.jovi.work.seo.text",
      },
    ],
    stats: [
      { value: "100", label: "case.jovi.stats.seo" },
      { value: "100", label: "case.jovi.stats.practices" },
      { value: "99", label: "case.jovi.stats.performance" },
    ],
    statsNote: "case.jovi.stats.note",
    valueTitle: "case.results.title",
    value: ["case.jovi.value.1", "case.jovi.value.2", "case.jovi.value.3"],
    cta: {
      title: "webdesign.cta.title",
      text: "webdesign.cta.text",
      button: "webdesign.cta.button",
      subject: "webdesign.cta.subject",
    },
    services: [{ href: "/diseno-web/", label: "case.webdesign.link" }],
  },
  lasercom: {
    name: "project.lasercom",
    title: "case.lasercom.title",
    description: "case.lasercom.description",
    heading: "case.lasercom.heading",
    intro: "case.lasercom.intro",
    site: "https://lasercom.es/",
    visit: "case.visit.web",
    facts: [
      { label: "case.facts.client", value: "project.lasercom" },
      { label: "case.facts.sector", value: "case.lasercom.sector" },
      {
        label: "case.facts.location",
        value: { text: "Riba-roja de Túria (Valencia)" },
      },
      {
        label: "case.facts.platform",
        value: { text: "Astro · WhatsApp · Gemini · Google Business Profile" },
      },
      { label: "case.facts.services", value: "case.lasercom.services" },
      { label: "case.facts.since", value: "case.lasercom.since" },
    ],
    challenge: ["case.lasercom.challenge.1", "case.lasercom.challenge.2"],
    work: [
      {
        title: "case.lasercom.work.design.title",
        text: "case.lasercom.work.design.text",
      },
      {
        title: "case.lasercom.work.quote.title",
        text: "case.lasercom.work.quote.text",
      },
      {
        title: "case.lasercom.work.seo.title",
        text: "case.lasercom.work.seo.text",
      },
      {
        title: "case.lasercom.work.bot.title",
        text: "case.lasercom.work.bot.text",
      },
    ],
    screens: {
      title: "case.lasercom.screens.title",
      note: "case.lasercom.screens.note",
      video: {
        src: "/projects/lasercom/bot.mp4",
        poster: "/projects/lasercom/bot-poster.webp",
        label: "case.lasercom.screens.video",
      },
      images: [
        {
          src: "/projects/lasercom/photos.webp",
          alt: "case.lasercom.screens.photos",
        },
        {
          src: "/projects/lasercom/preview.webp",
          alt: "case.lasercom.screens.preview",
        },
        {
          src: "/projects/lasercom/published.webp",
          alt: "case.lasercom.screens.published",
        },
      ],
    },
    valueTitle: "case.value.title",
    value: [
      "case.lasercom.value.1",
      "case.lasercom.value.2",
      "case.lasercom.value.3",
      "case.lasercom.value.4",
    ],
    cta: {
      title: "webdesign.cta.title",
      text: "webdesign.cta.text",
      button: "webdesign.cta.button",
      subject: "webdesign.cta.subject",
    },
    services: [
      { href: "/diseno-web/", label: "case.webdesign.link" },
      { href: "/automatizacion-ia/", label: "case.automation.link" },
    ],
    testimonial: {
      quote: "case.lasercom.testimonial",
      author: "Vicente Jose Codosero",
      original: "es",
      rating: 5,
      source: "case.testimonial.google",
    },
  },
  albinana: {
    name: "project.albinana",
    title: "case.albinana.title",
    description: "case.albinana.description",
    heading: "case.albinana.heading",
    intro: "case.albinana.intro",
    site: "https://www.farmaciaalbinana.es/",
    visit: "case.visit.web",
    facts: [
      { label: "case.facts.client", value: "project.albinana" },
      { label: "case.facts.sector", value: "case.albinana.sector" },
      { label: "case.facts.location", value: { text: "Bétera (Valencia)" } },
      {
        label: "case.facts.platform",
        value: { text: "Astro · n8n · Telegram · email" },
      },
      { label: "case.facts.services", value: "case.albinana.services" },
      { label: "case.facts.since", value: "case.albinana.since" },
    ],
    challenge: ["case.albinana.challenge.1", "case.albinana.challenge.2"],
    work: [
      {
        title: "case.albinana.work.messages.title",
        text: "case.albinana.work.messages.text",
      },
      {
        title: "case.albinana.work.layout.title",
        text: "case.albinana.work.layout.text",
      },
      {
        title: "case.albinana.work.edit.title",
        text: "case.albinana.work.edit.text",
      },
    ],
    valueTitle: "case.value.title",
    value: [
      "case.albinana.value.1",
      "case.albinana.value.2",
      "case.albinana.value.3",
    ],
    cta: {
      title: "case.albinana.cta.title",
      text: "case.albinana.cta.text",
      button: "case.cta.button",
      subject: "case.albinana.cta.subject",
    },
    services: [
      { href: "/automatizacion-ia/", label: "case.automation.link" },
      { href: "/diseno-web/", label: "case.webdesign.link" },
    ],
  },
  agora: {
    name: "project.agora",
    title: "case.agora.title",
    description: "case.agora.description",
    heading: "case.agora.heading",
    intro: "case.agora.intro",
    site: "https://www.agoraacademy.es/",
    visit: "case.visit.web",
    facts: [
      { label: "case.facts.client", value: "project.agora" },
      { label: "case.facts.sector", value: "case.agora.sector" },
      { label: "case.facts.location", value: { text: "Cuenca" } },
      { label: "case.facts.platform", value: { text: "Web · IA · PDF" } },
      { label: "case.facts.services", value: "case.agora.services" },
      { label: "case.facts.since", value: "case.agora.since" },
    ],
    challenge: ["case.agora.challenge.1", "case.agora.challenge.2"],
    work: [
      {
        title: "case.agora.work.describe.title",
        text: "case.agora.work.describe.text",
      },
      {
        title: "case.agora.work.publish.title",
        text: "case.agora.work.publish.text",
      },
      {
        title: "case.agora.work.seo.title",
        text: "case.agora.work.seo.text",
      },
    ],
    valueTitle: "case.value.title",
    value: ["case.agora.value.1", "case.agora.value.2", "case.agora.value.3"],
    cta: {
      title: "case.agora.cta.title",
      text: "case.agora.cta.text",
      button: "case.cta.button",
      subject: "case.agora.cta.subject",
    },
    services: [
      { href: "/automatizacion-ia/", label: "case.automation.link" },
      { href: "/diseno-web/", label: "case.webdesign.link" },
    ],
  },
  picon: {
    name: "project.picon",
    title: "case.picon.title",
    description: "case.picon.description",
    heading: "case.picon.heading",
    intro: "case.picon.intro",
    site: "https://piconsite.com/es",
    visit: "case.visit.web",
    facts: [
      { label: "case.facts.client", value: "project.picon" },
      { label: "case.facts.sector", value: "case.picon.sector" },
      {
        label: "case.facts.platform",
        value: { text: "Web · iOS · Android" },
      },
      { label: "case.facts.services", value: "case.picon.services" },
    ],
    challenge: ["case.picon.challenge.1", "case.picon.challenge.2"],
    work: [
      { title: "case.picon.work.web.title", text: "case.picon.work.web.text" },
      { title: "case.picon.work.app.title", text: "case.picon.work.app.text" },
      { title: "case.picon.work.ai.title", text: "case.picon.work.ai.text" },
    ],
    valueTitle: "case.value.title",
    value: ["case.picon.value.1", "case.picon.value.2", "case.picon.value.3"],
    cta: {
      title: "case.appAgora.cta.title",
      text: "case.appAgora.cta.text",
      button: "case.cta.button",
      subject: "case.appAgora.cta.subject",
    },
    services: [{ href: "/diseno-web/", label: "case.webdesign.link" }],
  },
  "app-agora": {
    name: "project.appAgora",
    title: "case.appAgora.title",
    description: "case.appAgora.description",
    heading: "case.appAgora.heading",
    intro: "case.appAgora.intro",
    imageAlt: "project.appAgora.image.alt",
    facts: [
      { label: "case.facts.client", value: "project.agora" },
      { label: "case.facts.sector", value: "case.appAgora.sector" },
      { label: "case.facts.location", value: { text: "Cuenca" } },
      {
        label: "case.facts.platform",
        value: { text: "iOS · SwiftUI · Supabase" },
      },
      { label: "case.facts.services", value: "case.appAgora.services" },
      { label: "case.facts.since", value: "case.appAgora.since" },
    ],
    challenge: ["case.appAgora.challenge.1", "case.appAgora.challenge.2"],
    work: [
      {
        title: "case.appAgora.work.today.title",
        text: "case.appAgora.work.today.text",
      },
      {
        title: "case.appAgora.work.money.title",
        text: "case.appAgora.work.money.text",
      },
      {
        title: "case.appAgora.work.native.title",
        text: "case.appAgora.work.native.text",
      },
    ],
    demo: true,
    screens: {
      video: {
        src: "/projects/app-agora/demo.mp4",
        poster: "/projects/app-agora/demo-poster.webp",
        label: "case.appAgora.screens.video",
      },
      images: [
        {
          src: "/projects/app-agora/students.webp",
          alt: "case.appAgora.screens.students",
        },
        {
          src: "/projects/app-agora/student.webp",
          alt: "case.appAgora.screens.student",
        },
        {
          src: "/projects/app-agora/accounting.webp",
          alt: "case.appAgora.screens.accounting",
        },
      ],
    },
    valueTitle: "case.value.title",
    value: [
      "case.appAgora.value.1",
      "case.appAgora.value.2",
      "case.appAgora.value.3",
    ],
    cta: {
      title: "case.appAgora.cta.title",
      text: "case.appAgora.cta.text",
      button: "case.cta.button",
      subject: "case.appAgora.cta.subject",
    },
  },
}
