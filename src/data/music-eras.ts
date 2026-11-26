export type MusicEra = {
  id: string;
  label: string;
  image: string;
  alt: string;
  title: string;
  description: string;
};

/** Era cards show the station's musical range — there is one stream, not one per decade. */
export const musicEras: MusicEra[] = [
  {
    id: "1940s-1950s",
    label: "1940s – 1950s",
    image: "/images/era-1940s-1950s.webp",
    alt: "Sepia portrait of a 1940s-style soul singer performing at a vintage microphone",
    title: "The Roots",
    description:
      "Gospel fervor, jump blues and early rhythm & blues laid the foundation — raw voices, big bands and the birth of a feeling.",
  },
  {
    id: "1960s",
    label: "1960s",
    image: "/images/era-1960s.webp",
    alt: "1960s-style soul vocalist in an elegant gold dress singing into a classic microphone",
    title: "The Golden Age",
    description:
      "Soul found its name. Tight harmonies, horn sections and songs of love and change carried a generation.",
  },
  {
    id: "1970s",
    label: "1970s",
    image: "/images/era-1970s.webp",
    alt: "1970s-style soul singer with an afro and sunglasses performing under warm orange light",
    title: "Funk & Philly Soul",
    description:
      "Lush strings, deep grooves and bold statements — the decade soul got funky, political and gloriously orchestral.",
  },
  {
    id: "1980s",
    label: "1980s",
    image: "/images/era-1980s.webp",
    alt: "1980s-style R&B vocalist in a glamorous red jacket singing on stage",
    title: "Quiet Storm & Glamour",
    description:
      "Silky ballads, synth-kissed grooves and unforgettable voices defined late-night radio and modern R&B.",
  },
  {
    id: "1990s",
    label: "1990s",
    image: "/images/era-1990s.webp",
    alt: "1990s-style R&B artist in sunglasses and headphones under deep blue studio light",
    title: "New Jack & Neo-Soul",
    description:
      "Hip-hop rhythms met classic songwriting, and a new wave of artists brought soul back to its organic roots.",
  },
  {
    id: "2000s",
    label: "2000s – Present",
    image: "/images/era-2000s.webp",
    alt: "Contemporary soul vocalist singing into a microphone with warm studio lighting",
    title: "Soul Today",
    description:
      "Contemporary voices honour the legacy while pushing the sound forward — independent, global and still deeply soulful.",
  },
];
