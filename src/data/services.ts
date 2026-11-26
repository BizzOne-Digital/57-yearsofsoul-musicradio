export type ServiceIcon = "radio" | "mic" | "megaphone" | "globe";

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
  icon: ServiceIcon;
  cta: { label: string; href: string; action?: "listen" };
};

export const services: Service[] = [
  {
    id: "live-radio",
    title: "Global Online Radio Broadcasting",
    short: "A continuous 24/7 soul music stream, accessible to listeners anywhere in the world.",
    description:
      "Our station streams around the clock — 24 hours a day, 7 days a week, 365 days a year. Tune in from any modern browser or your favourite media player, wherever you are.",
    points: ["Classic Soul", "R&B", "Neo-Soul", "Music from the 1940s to the present"],
    image: "/images/service-radio.webp",
    alt: "Radio broadcast desk with microphone, headphones and mixing console",
    icon: "radio",
    cta: { label: "Listen Live", href: "/", action: "listen" },
  },
  {
    id: "artist-promotion",
    title: "Emerging Artist Promotion",
    short: "Opportunities for emerging artists to share their music with passionate soul listeners.",
    description:
      "Independent and emerging artists can contact the station to discuss promotional opportunities. Tell us about your music and we will share the options currently available.",
    points: [
      "Music promotion inquiries",
      "Artist exposure opportunities",
      "Audio promotional opportunities",
      "Visual promotional opportunities",
    ],
    image: "/images/service-artist.webp",
    alt: "Emerging artist recording vocals in a warm-lit studio",
    icon: "mic",
    cta: { label: "Submit an Artist Inquiry", href: "/contact?inquiry=artist" },
  },
  {
    id: "brand-promotion",
    title: "Brand & Business Advertising",
    short: "Audio and visual promotional opportunities for consumer brands and businesses.",
    description:
      "International consumer brands and businesses can reach an audience that loves soul music. We offer audio and visual promotional opportunities shaped around your goals.",
    points: [
      "Brand awareness opportunities",
      "Audio advertising",
      "Visual promotions",
      "Business promotion inquiries",
    ],
    image: "/images/service-advertising.webp",
    alt: "Audio advertising studio with microphone, monitors and editing screens",
    icon: "megaphone",
    cta: { label: "Request Advertising Information", href: "/contact?inquiry=advertising" },
  },
  {
    id: "community",
    title: "Media & Community Engagement",
    short: "Connecting artists, listeners and communities through a shared love of soul.",
    description:
      "Soul music has always brought people together. We are building a digital media presence that connects listeners, artists, businesses and communities across generations and borders.",
    points: ["Media partnerships", "Community collaborations", "Cultural celebrations", "Cross-generational connection"],
    image: "/images/service-community.webp",
    alt: "Diverse community of soul music lovers enjoying music together",
    icon: "globe",
    cta: { label: "Explore Partnership Opportunities", href: "/contact?inquiry=partnership" },
  },
];
