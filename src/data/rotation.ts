/**
 * Album artwork supplied by the client for the "In Rotation" carousel.
 * Add more covers by dropping a square WebP into /public/images/rotation/
 * and adding an entry here. Leave artist/title empty when unknown.
 */
export type RotationCover = { image: string; artist?: string; title?: string };

export const rotationCovers: RotationCover[] = [
  { image: "/images/rotation/hodges-james-smith.webp", artist: "Hodges, James & Smith", title: "What Have You Done for Love?" },
  { image: "/images/rotation/three-of-love.webp", artist: "3 Of Love", title: "Newsy Neighbours" },
  { image: "/images/rotation/tommie-young.webp", artist: "Tommie Young", title: "Do You Still Feel the Same Way" },
  { image: "/images/rotation/soul-portrait-1.webp" },
  { image: "/images/rotation/lalomie-washburn.webp", artist: "Lalomie Washburn", title: "Could It Be" },
  { image: "/images/rotation/soul-portrait-2.webp" },
  { image: "/images/rotation/phyllis-hyman.webp", artist: "Phyllis Hyman", title: "Can't We Fall in Love Again" },
];

export const coverAlt = (c: RotationCover) =>
  c.artist ? `Album cover: ${c.artist}${c.title ? ` — ${c.title}` : ""}` : "Classic soul album artwork from the station's rotation";
