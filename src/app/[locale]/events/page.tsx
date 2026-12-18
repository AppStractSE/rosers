import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

interface Pillar {
  title: string;
  text: string;
  image: string;
}

interface EventItem {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/events">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Events" });
  return pageMetadata({
    locale: locale as Locale,
    href: "/events",
    title: t("meta.title"),
    description: t("meta.description"),
    image: t("hero.image"),
  });
}

/** Event photos large enough (3000px and more) to run the full width. */
const FULL_RES = new Set([
  "/saab-gripen.webp",
  "/Vinter_OS_Sydkorea.jpeg",
  "/kockums-hms-visby.webp",
]);

export default function EventsPage({ params }: PageProps<"/[locale]/events">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Events");
  const pillars = t.raw("pillars") as Pillar[];
  const items = t.raw("items") as EventItem[];

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        image={t("hero.image")}
      />

      <IntroSplit
        eyebrow={t("intro.eyebrow")}
        title={t("intro.title")}
        text={t("intro.text")}
      />

      {/* Pillars: three photos edge to edge */}
      <section className="grid md:grid-cols-3">
        {pillars.map((pillar) => (
          <div key={pillar.title}>
            <div className="relative aspect-4/5 md:aspect-auto md:h-[80svh]">
              <Image
                src={pillar.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 pt-10 pb-16 text-center sm:px-10">
              <h3 className="font-serif text-3xl font-extralight text-gold">
                {pillar.title}
              </h3>
              <p className="mx-auto mt-4 max-w-sm font-serif text-lg leading-relaxed text-ivory">
                {pillar.text}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Showcase: each event as one photo, to the edges only when the
          photo is sharp enough for it; the 900px press photos stay at a
          width where they are still crisp. */}
      <section className="pt-32 md:pt-52">
        <Reveal className="container-luxe mb-16 text-center md:mb-24">
          <Eyebrow>{t("showcase.eyebrow")}</Eyebrow>
          <Heading className="mx-auto mt-6 max-w-3xl">{t("showcase.title")}</Heading>
        </Reveal>

        <div className="space-y-24 md:space-y-36">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={{ pathname: "/events/[slug]", params: { slug: item.slug } }}
              className="group block"
            >
              {FULL_RES.has(item.image) ? (
                <div className="relative h-[70svh] w-full md:h-[90svh]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="container-luxe">
                  <div className="relative mx-auto aspect-4/3 max-w-3xl">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 48rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
              <div className="container-luxe pt-8 text-center">
                <p className="eyebrow">{item.subtitle}</p>
                <h3 className="mt-3 font-serif text-3xl font-light text-gold transition-colors group-hover:text-brass md:text-4xl">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="h-32 md:h-52" />

      <CtaBand />
    </>
  );
}
