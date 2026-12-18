import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["sv", "en"],
  defaultLocale: "sv",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/events": { sv: "/evenemang", en: "/events" },
    "/events/[slug]": { sv: "/evenemang/[slug]", en: "/events/[slug]" },
    "/consulting": { sv: "/konsultering", en: "/consulting" },
    "/about": { sv: "/om-oss", en: "/about" },
    "/contact": { sv: "/kontakt", en: "/contact" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathname = keyof typeof routing.pathnames;
export type StaticPathname = Exclude<Pathname, `${string}[${string}`>;
