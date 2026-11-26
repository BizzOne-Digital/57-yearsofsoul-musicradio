export const siteConfig = {
  name: "57 Years of Soul Music Radio",
  shortName: "Soul 57",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://57yearsofsoulmusicradio.com").replace(/\/$/, ""),
  description:
    "Online soul music radio streaming Soul, R&B and Neo-Soul from the 1940s to the present — live 24 hours a day, 7 days a week, 365 days a year.",
  tagline: "Retro Soul Music That Made The Soundtrack of Your Life",
  contact: {
    person: "Herb Vince Reid",
    email: "57yearsofsoulmusicradio@gmail.com",
    phone: "+1 604-256-4183",
    phoneHref: "tel:+16042564183",
    socialHandle: "@57YearsofSoulMusicRadio",
  },
  /**
   * Confirmed social profile URLs only. Leave empty until the client confirms
   * each profile — empty entries are never rendered as links.
   */
  social: {
    facebook: "",
    instagram: "",
    x: "",
    youtube: "",
  },
  ogImage: "/images/og-image.jpg",
} as const;
