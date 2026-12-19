import { linkClass } from "@/components/ui/ButtonLink";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import EventGallery, {
  type EventItem,
} from "@/components/sections/EventGallery";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";

interface Pillar {
  title: string;
  text: string;
  image: string;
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

export default function EventsPage({ params }: PageProps<"/[locale]/events">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Events");
  const pillars = t.raw("pillars") as Pillar[];
  const items = t.raw("items") as EventItem[];

  return (
    <>
      <PageHero
        title={t("hero.title")}
        image={t("hero.image")}
        action={
          <a className={linkClass} href="#projects">
            {t("hero.action")}
          </a>
        }
      />

      <IntroSplit
        eyebrow={t("intro.eyebrow")}
        title={t("intro.title")}
        text={t("intro.text")}
      />

      <section id="projects" className="pt-12 md:pt-24">
        <Reveal className="mb-9 px-[max(1.25rem,5vw)] md:mb-16">
          <Heading>{t("showcase.title")}</Heading>
        </Reveal>
        <EventGallery items={items} panorama="pyeongchang-2018" />
      </section>

      {/* How we work: three short columns of text after the photographs,
          each under a hairline, like the courses on a menu. */}
      <section className="container-luxe pt-24 md:pt-36">
        <Reveal>
          <Eyebrow>{t("pillarsEyebrow")}</Eyebrow>
        </Reveal>
        <div className="mt-10 grid gap-12 md:mt-12 md:grid-cols-3 md:gap-10 lg:gap-16">
          {pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              delay={i * 120}
              className="border-brass/30 border-t pt-8"
            >
              <h3 className="text-gold font-serif text-2xl font-extralight">
                {pillar.title}
              </h3>
              <p className="text-ivory mt-4 max-w-sm font-serif text-lg leading-relaxed">
                {pillar.text}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
