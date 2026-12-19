import { linkClass } from "@/components/ui/ButtonLink";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import { Heading } from "@/components/ui/Typography";
import EventGallery, {
  type EventItem,
} from "@/components/sections/EventGallery";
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

      {/* Pillars: three photos edge to edge */}
      <section className="grid md:grid-cols-3">
        {pillars.map((pillar) => (
          <div key={pillar.title}>
            <div className="relative aspect-5/4 md:aspect-auto md:h-[min(39vw,65svh)]">
              <Image
                src={pillar.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 pt-7 pb-12 text-center md:px-5 md:pb-0 lg:px-10 lg:pt-10">
              <h3 className="text-gold font-serif text-3xl font-extralight">
                {pillar.title}
              </h3>
              <p className="text-ivory mx-auto mt-4 max-w-sm font-serif text-lg leading-relaxed">
                {pillar.text}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section id="projects" className="pt-12 pb-20 md:py-32">
        <Reveal className="mb-9 px-6 md:mb-16 md:px-[4vw]">
          <Heading>{t("showcase.title")}</Heading>
        </Reveal>
        <EventGallery items={items} panorama="pyeongchang-2018" />
      </section>
      <CtaBand />
    </>
  );
}
