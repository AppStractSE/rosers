import ContactStrip from "@/components/sections/ContactStrip";
import { PageIntro, Prose } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

interface Item {
  title: string;
  text: string;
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
    image: "/rosers-consulting.webp",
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
      <PageIntro title={t("title")} lead={t("lead")} />

      <div className="wrap">
        <div className="relative aspect-4/5 sm:aspect-16/9">
          <Image
            src="/rosers-consulting.webp"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(min-width: 84rem) 80rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <section className="wrap py-24 md:py-36">
        <Prose
          text={t("intro")}
          className="mx-auto max-w-2xl [&>p:first-child]:text-ink md:[&>p:first-child]:text-[1.625rem]"
        />

        <div className="mt-24 grid gap-14 md:mt-32 md:grid-cols-3 md:gap-12 lg:gap-16">
          {items.map((item) => (
            <div key={item.title} className="border-t border-ink pt-8">
              <h2 className="headline text-xl">{item.title}</h2>
              <p className="mt-5 font-serif text-[1.25rem] leading-[1.6] text-ink-soft">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
