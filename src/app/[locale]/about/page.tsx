import { linkClass } from "@/components/ui/ButtonLink";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import HistoryDial, {
  type HistoryItem,
} from "@/components/sections/HistoryDial";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import PhotoPairs, {
  type PhotoPairItem,
} from "@/components/sections/PhotoPairs";
import { Heading } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";

type TeamItem = PhotoPairItem;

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
  const whatWeDo = t.raw("whatWeDo.items") as PhotoPairItem[];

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
        image={{ src: t("intro.image"), alt: t("intro.imageAlt") }}
      />

      {/* What we do */}
      <section className="container-luxe py-20 md:py-32">
        <Reveal>
          <Heading>{t("whatWeDo.title")}</Heading>
        </Reveal>
        <div className="mt-12 md:mt-20">
          <PhotoPairs items={whatWeDo} />
        </div>
      </section>

      {/* History timeline */}
      <section
        id="history"
        className="bg-ink-850 overflow-hidden py-16 md:py-28"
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

      {/* Team */}
      <section className="container-luxe py-20 md:py-32">
        <PhotoPairs items={team} />
      </section>

      <CtaBand />
    </>
  );
}
