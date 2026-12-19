import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { eventSlugs } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use } from "react";
import { FULL_RES_EVENT_PHOTOS } from "@/lib/images";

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
  const next = items[(index + 1) % items.length];

  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow={item.subtitle}
        title={item.title}
        image={item.image}
        imageAlt={item.title}
        contained={!FULL_RES_EVENT_PHOTOS.has(item.image)}
        before={
          <Link
            href="/events"
            className="group text-gold hover:text-brass mb-9 inline-flex items-center gap-3 font-sans text-[0.6875rem] tracking-[0.18em] uppercase transition-colors"
          >
            <ArrowLeft
              aria-hidden
              strokeWidth={1.2}
              className="size-5 transition-transform group-hover:-translate-x-1"
            />
            {t("back")}
          </Link>
        }
      />

      {/* Story */}
      <section className="container-luxe py-16 md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <Prose
            text={item.description}
            className="[&>p:first-child]:text-ivory mx-auto max-w-[31em] text-xl leading-[1.55] md:text-2xl"
          />
        </Reveal>
      </section>

      {/* Next event */}
      <section className="border-brass/15 bg-ink-850 border-t">
        <Link
          href={{ pathname: "/events/[slug]", params: { slug: next.slug } }}
          className="group container-luxe grid items-center gap-7 py-14 md:grid-cols-12 md:gap-12 md:py-20"
        >
          <div className="bg-ink-800 relative aspect-4/3 overflow-hidden md:col-span-6">
            <Image
              src={next.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <p className="eyebrow">{t("nextEvent")}</p>
            <p className="text-gold group-hover:text-brass mt-4 font-serif text-3xl leading-[1.05] font-extralight transition-colors md:text-4xl xl:text-5xl">
              {next.title}
            </p>
            <p className="text-brass mt-4 font-serif text-xl">
              {next.subtitle}
            </p>
            <ArrowRight
              aria-hidden
              strokeWidth={1}
              className="text-gold ease-luxe mt-5 size-6 transition-transform duration-500 group-hover:translate-x-2"
            />
          </div>
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
