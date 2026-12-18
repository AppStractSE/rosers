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
      <section className="container-luxe pb-32 md:pb-52">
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
      <section className="border-t border-brass/15 bg-ink-850 py-32 md:py-52">
        <div className="container-luxe">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>{t("showcase.eyebrow")}</Eyebrow>
              <Heading className="mt-6">{t("showcase.title")}</Heading>
            </div>
            <p className="font-serif text-xl leading-relaxed text-ivory/70 lg:col-span-5 lg:col-start-8 lg:self-end">
              {t("showcase.text")}
            </p>
          </Reveal>

          <div className="mt-24 space-y-32 md:mt-36 md:space-y-48">
            {items.map((item) => (
              <Reveal key={item.slug}>
                <Link
                  href={{ pathname: "/events/[slug]", params: { slug: item.slug } }}
                  className="group block"
                >
                  <div className="relative aspect-4/5 overflow-hidden bg-ink-800 sm:aspect-16/9">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 90rem) 84rem, 100vw"
                      className="object-cover transition-opacity duration-700 group-hover:opacity-90"
                    />
                  </div>
                  <div className="mt-8 text-center">
                    <p className="eyebrow">{item.subtitle}</p>
                    <h3 className="mt-3 font-serif text-3xl font-light text-gold transition-colors group-hover:text-ivory md:text-4xl">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand image="/event006.webp" />
    </>
  );
}
