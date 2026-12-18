import ContactStrip from "@/components/sections/ContactStrip";
import HistoryDial, { type HistoryItem } from "@/components/sections/HistoryDial";
import Quote, { type Review } from "@/components/sections/Quote";
import RoyalWarrant from "@/components/sections/RoyalWarrant";
import { PageIntro, Prose } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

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
    image: "/skara-stadshotell.webp",
  });
}

export default function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("About");
  const history = t.raw("history") as HistoryItem[];
  const reviews = useTranslations().raw("Reviews") as Review[];

  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />

      <div className="wrap">
        <div className="relative aspect-4/5 sm:aspect-16/9">
          <Image
            src="/skara-stadshotell.webp"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(min-width: 84rem) 80rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <section className="wrap grid items-start gap-12 py-24 md:grid-cols-12 md:gap-16 md:py-36">
        <div className="relative aspect-3/4 w-full max-w-sm md:col-span-4 md:max-w-none">
          <Image
            src="/bengt.webp"
            alt={t("portraitAlt")}
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <Prose
            text={t("intro")}
            className="[&>p:first-child]:text-ink md:[&>p:first-child]:text-[1.625rem]"
          />
        </div>
      </section>

      <section id="history" className="overflow-hidden bg-ink py-24 text-paper md:py-32">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="headline text-3xl md:text-4xl">{t("timeline.title")}</h2>
            <p className="max-w-sm font-serif text-xl text-paper/65 italic md:text-right">
              {t("timeline.lead")}
            </p>
          </div>
          <div className="mt-16 md:mt-20">
            <HistoryDial
              items={history}
              labels={{
                previous: t("timeline.previous"),
                next: t("timeline.next"),
                play: t("timeline.play"),
                pause: t("timeline.pause"),
              }}
            />
          </div>
        </div>
      </section>

      <section className="wrap py-24 md:py-36">
        <h2 className="headline text-center text-3xl md:text-4xl">{t("quotesTitle")}</h2>
        <div className="mt-16 grid gap-16 md:mt-20 md:grid-cols-2 md:gap-x-20 md:gap-y-24">
          {reviews.map((r) => (
            <Quote key={r.name} review={r} size="md" />
          ))}
        </div>
      </section>

      <RoyalWarrant />
      <ContactStrip />
    </>
  );
}
