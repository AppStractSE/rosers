import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import FeatureRow from "@/components/sections/FeatureRow";
import HistoryDial, { type HistoryItem } from "@/components/sections/HistoryDial";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import Royalty from "@/components/sections/Royalty";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";

interface TeamItem {
  title: string;
  subtitle: string;
  text: string;
  image: string;
}

type Milestone = HistoryItem;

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

      {/* History timeline */}
      <section
        id="history"
        className="scroll-mt-20 overflow-hidden border-t border-brass/15 bg-ink-850 py-32 md:py-52"
      >
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <Eyebrow>{t("history.eyebrow")}</Eyebrow>
            <Heading className="mt-6">{t("history.title")}</Heading>
            <p className="mt-8 font-serif text-xl leading-relaxed text-ivory/70">
              {t("history.text")}
            </p>
          </Reveal>

          <div className="mt-16 text-ivory md:mt-20">
            <HistoryDial
              items={milestones}
              labels={{
                previous: t("history.controls.previous"),
                next: t("history.controls.next"),
                play: t("history.controls.play"),
                pause: t("history.controls.pause"),
              }}
            />
          </div>
        </div>
      </section>

      <Royalty />

      <CtaBand image="/food006.webp" />
    </>
  );
}
