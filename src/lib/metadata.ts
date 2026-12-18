import { getPathname } from "@/i18n/navigation";
import { routing, type Locale, type Pathname } from "@/i18n/routing";
import type { Metadata } from "next";
import { SITE_URL } from "./site";

export function localizedUrl(locale: Locale, href: Pathname) {
  const path = getPathname({ locale, href });
  return `${SITE_URL}${path === `/${locale}/` ? `/${locale}` : path}`;
}

export function pageMetadata({
  locale,
  href,
  title,
  description,
  image = "/hero-image-homepage.webp",
}: {
  locale: Locale;
  href: Pathname;
  title?: string;
  description: string;
  image?: string;
}): Metadata {
  const url = localizedUrl(locale, href);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [l, localizedUrl(l, href)]),
        ),
        "x-default": localizedUrl(routing.defaultLocale, href),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Rosers",
      locale: locale === "sv" ? "sv_SE" : "en_US",
      url,
      ...(title ? { title: `${title} | Rosers` } : {}),
      description,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      description,
      images: [image],
    },
  };
}
