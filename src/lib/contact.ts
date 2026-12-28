// How to reach us and who runs the site: one place for the email, the
// WhatsApp number, the Instagram profile and the company's legal data (LSSI art. 10)
export const email = "contact@kaizencode.es"

// International format without "+" or spaces, as wa.me expects it
const whatsappNumber = "34622233684"
export const whatsappDisplay = "+34 622 23 36 84"

export const instagramUrl = "https://www.instagram.com/kaizencode/"
// Opens a direct message to the profile instead of the profile itself
export const instagramMessageUrl = "https://ig.me/m/kaizencode"

// Official profiles, listed as sameAs in the structured data so Google and AI
// search tie them to the company. Add the LinkedIn company page and Clutch
// here once they are published
export const companyProfiles = [
  instagramUrl,
  "https://www.google.com/maps?cid=18208347427046395086",
  "https://github.com/kaizencode-sl",
  "https://www.sortlist.com/agency/kaizencode",
]

export const company = {
  legalName: "Kaizencode S.L.",
  taxId: "B70792932",
  // Companies Registry details, which the legal notice must show (LSSI art.
  // 10.1.b): "Registro Mercantil de Cuenca, tomo X, folio X, hoja CU-X".
  // Empty hides the line
  registry: "",
  street: "Calle Hermanos Becerril 36, 3.º D",
  postalCode: "16004",
  locality: "Cuenca",
  region: "Castilla-La Mancha",
}

export const companyAddress = `${company.street}, ${company.postalCode} ${company.locality}`

export function mailtoHref(subject: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`
}

// Opens a chat with the message already typed, so the visitor only taps send
export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
