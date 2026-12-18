/** Event case studies. Copy lives in messages under Events.items.<slug>. */
export const events = [
  { slug: "carl-philip-sofia", image: "/prince-carl-philip-and-princess-sofia.webp" },
  { slug: "victoria-daniel", image: "/princess-victoria-and-prince-daniel.webp" },
  { slug: "pyeongchang-2018", image: "/Vinter_OS_Sydkorea.jpeg" },
  { slug: "volvo-ocean-race", image: "/volvo-ocean-race.webp" },
  { slug: "expo-2010-shanghai", image: "/shanghai-world-expo.webp" },
  { slug: "hms-visby", image: "/kockums-hms-visby.webp" },
  { slug: "saab-gripen", image: "/saab-gripen.webp" },
] as const;

export type EventSlug = (typeof events)[number]["slug"];

export function getEvent(slug: string) {
  const index = events.findIndex((e) => e.slug === slug);
  if (index === -1) return null;
  return {
    ...events[index],
    next: events[(index + 1) % events.length],
  };
}
