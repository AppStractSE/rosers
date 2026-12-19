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
import { use } from "react";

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
        image={{ src: t("intro.image"), alt: t("intro.imageAlt") }}
      />

      <section id="projects" className="pt-20 pb-24 md:pt-32 md:pb-36">
        <Reveal className="mb-9 px-[max(1.25rem,5vw)] md:mb-16">
          <Heading>{t("showcase.title")}</Heading>
        </Reveal>
        <EventGallery items={items} panorama="saab-gripen" />
      </section>

      <CtaBand />
    </>
  );
}
