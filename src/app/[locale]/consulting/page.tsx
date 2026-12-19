import { ButtonLink } from "@/components/ui/ButtonLink";
import CtaBand from "@/components/sections/CtaBand";
import PhotoPairs from "@/components/sections/PhotoPairs";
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
        title={t("hero.title")}
        image={t("hero.image")}
        action={<ButtonLink href="/contact">{t("hero.action")}</ButtonLink>}
      />

      <IntroSplit
        eyebrow={t("intro.eyebrow")}
        title={t("intro.title")}
        text={t("intro.text")}
        image={{ src: t("intro.image"), alt: t("intro.imageAlt") }}
      />

      <section className="container-luxe py-20 md:py-32">
        <PhotoPairs items={items} columns={3} sepia />
      </section>

      <CtaBand consulting />
    </>
  );
}
