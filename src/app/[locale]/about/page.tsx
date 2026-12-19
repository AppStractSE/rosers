import { linkClass } from "@/components/ui/ButtonLink";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import FeatureRow from "@/components/sections/FeatureRow";
import HistoryDial, {
  type HistoryItem,
} from "@/components/sections/HistoryDial";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import Royalty from "@/components/sections/Royalty";
import { Heading } from "@/components/ui/Typography";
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
        title={t("hero.title")}
        image={t("hero.image")}
        action={
          <a className={linkClass} href="#history">
            {t("hero.action")}
          </a>
        }
      />

      <IntroSplit
        eyebrow={t("intro.eyebrow")}
        title={t("intro.title")}
        text={t("intro.text")}
      />

      {/* Team */}
      <section className="container-luxe space-y-16 pb-20 md:space-y-28 md:pb-32">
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
        className="border-brass/15 bg-ink-850 overflow-hidden border-t py-16 md:py-28"
      >
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <Heading>{t("history.title")}</Heading>
            <p className="text-ivory mt-4 font-serif text-xl leading-relaxed">
              {t("history.text")}
            </p>
          </Reveal>

          <div className="text-ivory mt-9 md:mt-14">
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

      <CtaBand />
    </>
  );
}
