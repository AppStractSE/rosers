import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { eventSlugs } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use } from "react";
import { FULL_RES_EVENT_PHOTOS } from "@/lib/images";

interface EventItem {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
}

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
            className="mb-10 inline-block font-sans text-xs tracking-[0.24em] text-ivory uppercase transition-colors hover:text-gold"
          >
            {t("back")}
          </Link>
        }
      />

      {/* Story */}
      <section className="container-luxe py-32 md:py-52">
        <Reveal className="mx-auto max-w-3xl">
          <Prose
            text={item.description}
            className="mx-auto max-w-2xl md:text-2xl md:leading-relaxed [&>p:first-child]:text-ivory"
          />
        </Reveal>
      </section>

      {/* Next event */}
      <section className="border-t border-brass/15 bg-ink-850">
        <Link
          href={{ pathname: "/events/[slug]", params: { slug: next.slug } }}
          className="group container-luxe grid items-center gap-10 py-20 md:grid-cols-12 md:gap-16 md:py-28"
        >
          <div className="relative aspect-4/3 overflow-hidden bg-ink-800 md:col-span-6">
            <Image
              src={next.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow">{t("nextEvent")}</p>
            <p className="mt-6 font-serif text-4xl leading-[1.05] font-extralight text-gold transition-colors group-hover:text-brass md:text-6xl">
              {next.title}
            </p>
            <p className="mt-4 font-serif text-xl text-brass">{next.subtitle}</p>
            <ArrowRight
              aria-hidden
              strokeWidth={1}
              className="mt-8 size-6 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-2"
            />
          </div>
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
