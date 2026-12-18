import CtaBand from "@/components/sections/CtaBand";
import FeatureRow from "@/components/sections/FeatureRow";
import IntroSplit from "@/components/sections/IntroSplit";
import PageHero from "@/components/sections/PageHero";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";

interface Item {
  title: string;
  subtitle: string;
  text: string;
  image: string;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/consulting">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Consulting" });
  return pageMetadata({
    locale: locale as Locale,
    href: "/consulting",
    title: t("meta.title"),
    description: t("meta.description"),
    image: t("hero.image"),
  });
}

export default function ConsultingPage({
  params,
}: PageProps<"/[locale]/consulting">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Consulting");
  const items = t.raw("items") as Item[];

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

      <section className="border-t border-brass/15 bg-ink-850 py-32 md:py-52">
        <div className="container-luxe space-y-28 md:space-y-40">
          {items.map((item, i) => (
            <FeatureRow
              key={item.title}
              index={i + 1}
              eyebrow={item.subtitle}
              title={item.title}
              text={item.text}
              image={item.image}
              reverse={i % 2 === 1}
            />
          ))}
        </div>
      </section>

      <CtaBand image="/food002.webp" />
    </>
  );
}
