import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import FeatureRow from "@/components/sections/FeatureRow";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import { Eyebrow, Heading } from "@/components/ui/Typography";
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

      {/* Pillars */}
      <section className="container-luxe pb-24 md:pb-36">
        <div className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-10">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 120} className="group">
              <div className="relative aspect-4/5 overflow-hidden bg-ink-800">
                <Image
                  src={pillar.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1.8s] ease-luxe group-hover:scale-105"
                />
              </div>
              <p className="mt-6 font-serif text-xl font-extralight text-brass">
                0{i + 1}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-extralight text-gold">
                {pillar.title}
              </h3>
              <p className="mt-4 font-serif text-lg leading-relaxed text-ivory/70">
                {pillar.text}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Showcase */}
      <section className="border-t border-brass/15 bg-ink-850 py-24 md:py-36">
        <div className="container-luxe">
          <Reveal className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>{t("showcase.eyebrow")}</Eyebrow>
              <Heading className="mt-6">{t("showcase.title")}</Heading>
              <p className="mt-6 max-w-lg font-serif text-xl text-ivory/70">
                {t("showcase.text")}
              </p>
            </div>
            <nav
              aria-label={t("showcase.title")}
              className="lg:col-span-5 lg:col-start-8"
            >
              <ol className="divide-y divide-brass/15 border-y border-brass/15">
                {items.map((item, i) => (
                  <li key={item.slug}>
                    <a
                      href={`#${item.slug}`}
                      className="group flex items-baseline gap-5 py-4 transition-colors"
                    >
                      <span className="font-sans text-[0.625rem] tracking-[0.2em] text-brass tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-xl text-ivory/80 transition-colors group-hover:text-gold">
                        {item.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>

          <div className="mt-24 space-y-28 md:mt-36 md:space-y-40">
            {items.map((item, i) => (
              <FeatureRow
                key={item.slug}
                id={item.slug}
                index={i + 1}
                eyebrow={item.subtitle}
                title={item.title}
                text={item.description}
                image={item.image}
                reverse={i % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand image="/event006.webp" />
    </>
  );
}
