import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

// Old URLs from the previous site structure, kept so links and search
// rankings carry over to the new pages.
const legacyRedirects: Array<[string, string]> = [
  ["/sv/konceptet", "/sv"],
  ["/sv/konceptet/rosers-globala-evenemang", "/sv/evenemang"],
  ["/sv/konceptet/rosers-konsultering", "/sv/konsultering"],
  ["/sv/om-oss/vad-vi-gor", "/sv/om-oss"],
  ["/sv/om-oss/vilka-vi-ar", "/sv/om-oss"],
  ["/sv/om-oss/var-historia", "/sv/om-oss#history"],
  ["/sv/julbord", "/sv"],
  ["/en/the-concept", "/en"],
  ["/en/the-concept/rosers-global-events", "/en/events"],
  ["/en/the-concept/rosers-consulting", "/en/consulting"],
  ["/en/about/what-we-do", "/en/about"],
  ["/en/about/who-we-are", "/en/about"],
  ["/en/about/our-history", "/en/about#history"],
  ["/en/julebord", "/en"],
];

const nextConfig: NextConfig = {
  devIndicators: false,
  // Serve every photo at full quality; other values are coerced to 100.
  images: { qualities: [100] },
  // The preview at dev.rosers.se must stay out of search results; only
  // rosers.se is indexed.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "dev.rosers.se" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      ...legacyRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      {
        source: "/:locale/links",
        destination: "https://bento.me/rosers",
        permanent: true,
      },
      {
        source: "/links",
        destination: "https://bento.me/rosers",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
