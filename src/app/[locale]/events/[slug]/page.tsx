import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { Prose } from "@/components/ui/Typography";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { eventSlugs } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";

import type { EventItem } from "@/components/sections/EventGallery";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    eventSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/events/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "Events" });
  const item = (t.raw("items") as EventItem[]).find((e) => e.slug === slug);
  if (!item) return {};
  return pageMetadata({
    locale: locale as Locale,
    href: { pathname: "/events/[slug]", params: { slug } },
    title: item.title,
    description: item.description.split(/\n\n/)[0],
    image: item.image,
  });
}

export default function EventPage({
  params,
}: PageProps<"/[locale]/events/[slug]">) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Events");
  const items = t.raw("items") as EventItem[];
  const index = items.findIndex((e) => e.slug === slug);
  if (index === -1) notFound();
  const item = items[index];

  return (
    <>
      {/* Photo and story side by side */}
      <section className="container-luxe pt-28 pb-24 md:pt-40 md:pb-36">
        <Link
          href="/events"
          className="group text-gold hover:text-brass mb-8 inline-flex items-center gap-3 py-3 font-sans text-[0.6875rem] tracking-[0.18em] uppercase transition-colors md:mb-12"
        >
          <ArrowLeft
            aria-hidden
            strokeWidth={1.2}
            className="size-5 transition-transform group-hover:-translate-x-1"
          />
          <span className="hover-line">{t("back")}</span>
        </Link>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {/* Most event photos are 900px wide: never wider than this. */}
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                preload
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="animate-fade-in object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-center">
            {item.subtitle && <p className="eyebrow mb-5">{item.subtitle}</p>}
            <h1 className="text-gold font-serif text-[clamp(2.25rem,12vw,3rem)] leading-[1.03] font-extralight tracking-[-0.016em] text-balance md:text-6xl">
              {item.title}
            </h1>
            <Reveal delay={120}>
              <Prose text={item.description} className="mt-8 md:mt-10" />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
