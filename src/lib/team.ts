import type { UiKey } from "@/i18n/ui"

export const cities = ["cuenca", "valencia", "malaga"] as const

export type City = (typeof cities)[number]

// Autonomous community of each city, for the address in structured data
export const cityRegions: Record<City, string> = {
  cuenca: "Castilla-La Mancha",
  valencia: "Comunidad Valenciana",
  malaga: "Andalucía",
}

export const team = [
  {
    nameKey: "about.member.omar",
    roleKey: "about.role.omar",
    city: "cuenca",
    linkedin: "https://www.linkedin.com/in/omar-caja-garcia/",
    avatar: "/team/omarcaja.webp",
  },
  {
    nameKey: "about.member.misha",
    roleKey: "about.role.misha",
    city: "malaga",
    linkedin: "https://www.linkedin.com/in/mikhail-albershtein/",
    avatar: "/team/misha.webp",
  },
  {
    nameKey: "about.member.jose",
    roleKey: "about.role.jose",
    city: "valencia",
    linkedin:
      "https://www.linkedin.com/in/jose-mar%C3%ADa-mart%C3%ADnez-840165172/",
    avatar: "/team/josemaria.webp",
  },
] as const satisfies readonly {
  nameKey: UiKey
  roleKey: UiKey
  city: City
  linkedin: string
  avatar: string
}[]

// City landings only exist in Spanish, so every language links to them
export function cityPath(city: City) {
  return `/desarrollo-software-${city}/`
}
