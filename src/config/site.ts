export const siteConfig = {
  name: "57 Years of Soul Music Radio",
  shortName: "Soul 57",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://57yearsofsoulmusicradio.com").replace(/\/$/, ""),
  description:
    "Nonstop retro soul radio, 24/7. No talk — just pure soul from the past to the present, from mainstream classics to deep crate-digging rarities: The Supremes to the unknown, Beyoncé to Little Mildred.",
  tagline: "Retro Soul Music That Made The Soundtrack of Your Life",
  /** Client-supplied taglines */
  taglines: {
    primary: "From The Supremes to the Unknown, 24/7 Straight.",
    secondary: "Nearly Six Decades of Pure Groove. No Talk. All Soul, All the Time.",
  },
  contact: {
    person: "Herb Vince Reid",
    email: "57yearsofsoulmusicradio@gmail.com",
    phone: "+1 604-256-4183",
    phoneHref: "tel:+16042564183",
    socialHandle: "@fiftysevenyearsofsoulmusic",
  },
  /**
   * Confirmed social profile URLs only. Leave empty until the client confirms
   * each profile — empty entries are never rendered as links.
   */
  social: {
    facebook: "",
    instagram: "https://www.instagram.com/fiftysevenyearsofsoulmusic/",
    x: "",
    youtube: "",
  },
  ogImage: "/images/og-image.jpg",
} as const;
