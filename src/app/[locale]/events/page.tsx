import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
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
  const common = useTranslations("Common");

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
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>{t("showcase.eyebrow")}</Eyebrow>
              <Heading className="mt-6">{t("showcase.title")}</Heading>
            </div>
            <p className="font-serif text-xl leading-relaxed text-ivory/70 lg:col-span-5 lg:col-start-8 lg:self-end">
              {t("showcase.text")}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-x-6 gap-y-16 md:mt-24 md:grid-cols-2 lg:gap-x-10 lg:gap-y-20">
            {items.map((item, i) => (
              <Reveal
                key={item.slug}
                delay={(i % 2) * 120}
                className={i === 0 ? "md:col-span-2" : undefined}
              >
                <Link
                  href={{ pathname: "/events/[slug]", params: { slug: item.slug } }}
                  className="group block"
                >
                  <div
                    className={cn(
                      "relative overflow-hidden bg-ink-800",
                      i === 0 ? "aspect-4/5 sm:aspect-21/9" : "aspect-4/3",
                    )}
                  >
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes={i === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                      className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105"
                    />
                  </div>
                  <p className="eyebrow mt-7">{item.subtitle}</p>
                  <h3 className="mt-3 font-serif text-3xl font-light text-gold transition-colors group-hover:text-ivory md:text-4xl">
                    {item.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-3 font-sans text-xs tracking-[0.24em] text-ivory/70 uppercase transition-colors group-hover:text-gold">
                    {common("readMore")}
                    <ArrowRight
                      aria-hidden
                      strokeWidth={1.25}
                      className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                    />
                  </span>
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
