import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import FeatureRow from "@/components/sections/FeatureRow";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import Royalty from "@/components/sections/Royalty";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

interface TeamItem {
  title: string;
  subtitle: string;
  text: string;
  image: string;
}

interface ServiceItem {
  title: string;
  text: string;
  image: string;
}

interface Milestone {
  year: string;
  title: string;
  text: string;
  image: string;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About" });
  return pageMetadata({
    locale: locale as Locale,
    href: "/about",
    title: t("meta.title"),
    description: t("meta.description"),
    image: t("hero.image"),
  });
}

export default function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("About");
  const team = t.raw("team") as TeamItem[];
  const services = t.raw("services.items") as ServiceItem[];
  const milestones = t.raw("history.items") as Milestone[];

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

      {/* Team */}
      <section className="container-luxe space-y-28 pb-24 md:space-y-40 md:pb-36">
        {team.map((item, i) => (
          <FeatureRow
            key={item.title}
            eyebrow={item.subtitle}
            title={item.title}
            text={item.text}
            image={item.image}
            reverse={i % 2 === 1}
          />
        ))}
      </section>

      {/* What we do */}
      <section
        id="services"
        className="border-t border-brass/15 bg-ink-850 py-24 md:py-36"
      >
        <div className="container-luxe">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>{t("services.eyebrow")}</Eyebrow>
              <Heading className="mt-6">{t("services.title")}</Heading>
            </div>
            <p className="font-serif text-xl leading-relaxed text-ivory/70 lg:col-span-5 lg:col-start-8 lg:self-end">
              {t("services.text")}
            </p>
          </Reveal>
          <div className="mt-16 grid gap-px bg-brass/15 sm:grid-cols-2 lg:grid-cols-4 md:mt-24">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                delay={i * 100}
                className="group bg-ink-850 p-6 md:p-8"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-ink-800">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale-[30%] transition-[transform,filter] duration-[1.6s] ease-luxe group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-8 font-serif text-2xl font-light text-gold">
                  {service.title}
                </h3>
                <p className="mt-3 font-serif text-lg leading-relaxed text-ivory/70">
                  {service.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* History timeline */}
      <section id="history" className="scroll-mt-20 py-24 md:py-36">
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <Eyebrow>{t("history.eyebrow")}</Eyebrow>
            <Heading className="mt-6">{t("history.title")}</Heading>
            <p className="mt-8 font-serif text-xl leading-relaxed text-ivory/70">
              {t("history.text")}
            </p>
          </Reveal>

          <ol className="relative mt-20 md:mt-28">
            <span
              aria-hidden
              className="absolute top-0 bottom-0 left-[0.4375rem] w-px bg-linear-to-b from-brass/60 via-brass/30 to-transparent md:left-1/2"
            />
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className="relative grid gap-8 pb-20 pl-12 last:pb-0 md:grid-cols-2 md:gap-20 md:pb-28 md:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute top-3 left-0 size-[0.9375rem] rounded-full border border-brass bg-ink-900 md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="absolute inset-1 rounded-full bg-gold" />
                </span>
                <Reveal
                  className={cn(
                    "md:pr-12 md:text-right",
                    i % 2 === 1 && "md:order-2 md:pr-0 md:pl-12 md:text-left",
                  )}
                >
                  <p className="font-serif text-6xl font-extralight text-gold md:text-7xl">
                    {m.year}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl font-light text-ivory md:text-3xl">
                    {m.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-4 max-w-md font-serif text-lg leading-relaxed text-ivory/70",
                      i % 2 === 0 && "md:ml-auto",
                    )}
                  >
                    {m.text}
                  </p>
                </Reveal>
                <Reveal
                  delay={120}
                  className={cn(i % 2 === 1 ? "md:order-1 md:pr-12" : "md:pl-12")}
                >
                  <div className="relative aspect-3/2 overflow-hidden bg-ink-800">
                    <Image
                      src={m.image}
                      alt={m.title}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Royalty />

      <CtaBand image="/food006.webp" />
    </>
  );
}
