import { routing } from "@/i18n/routing";
import { eventSlugs } from "@/lib/events";
import { localizedUrl, type Href } from "@/lib/metadata";
import type { MetadataRoute } from "next";

const pages: Href[] = [
  "/",
  "/events",
  ...eventSlugs.map((slug) => ({
    pathname: "/events/[slug]" as const,
    params: { slug },
  })),
  "/consulting",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, href),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, localizedUrl(l, href)]),
        ),
      },
    })),
  );
}
