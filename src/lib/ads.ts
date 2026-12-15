// Google tags: Ads conversions and Analytics (GA4). Both ids are public: they
// ship in every page. With both empty the site loads nothing from Google and
// shows no cookie banner; either one turns the banner on

// Google Ads (Goals > Conversions > the action > Tag setup > Install the tag
// yourself): send_to "AW-123456789/AbC-dEf" is id "AW-123456789" and label
// "AbC-dEf". An empty label skips that conversion
export const googleAds = {
  id: "",
  labels: { whatsapp: "", email: "" },
}

// Google Analytics 4 (Admin > Data streams > the web stream): "G-XXXXXXXXXX".
// Every WhatsApp, email or Instagram DM click is sent as a generate_lead
// event; mark it as a key event in GA4 to count it as a conversion
export const googleAnalytics = { id: "" }

// Production builds only, so local visits never count
export const tagsEnabled =
  import.meta.env.PROD && (googleAds.id !== "" || googleAnalytics.id !== "")
