import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import { Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { eventSlugs } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use } from "react";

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
      <section className="relative flex h-[78svh] min-h-[540px] items-end overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-ink-900 via-ink-900/40 to-ink-950/40"
        />
        <div className="container-luxe relative pb-16 md:pb-24">
          <Link
            href="/events"
            className="group inline-flex items-center gap-3 font-sans text-xs tracking-[0.24em] text-ivory/80 uppercase transition-colors hover:text-gold"
          >
            <ArrowLeft
              aria-hidden
              strokeWidth={1.25}
              className="size-4 transition-transform duration-500 ease-luxe group-hover:-translate-x-1"
            />
            {t("back")}
          </Link>
          <p className="eyebrow animate-fade-up mt-10">{item.subtitle}</p>
          <h1
            className="animate-fade-up mt-6 max-w-4xl font-serif text-5xl leading-[1.02] font-extralight tracking-[-0.015em] text-gold sm:text-6xl md:text-7xl xl:text-8xl"
            style={{ animationDelay: "150ms" }}
          >
            {item.title}
          </h1>
        </div>
      </section>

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
              className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105"
            />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow">{t("nextEvent")}</p>
            <p className="mt-6 font-serif text-4xl leading-[1.05] font-extralight text-gold transition-colors group-hover:text-ivory md:text-6xl">
              {next.title}
            </p>
            <p className="mt-4 font-serif text-xl text-ivory/60">{next.subtitle}</p>
            <ArrowRight
              aria-hidden
              strokeWidth={1}
              className="mt-8 size-6 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-2"
            />
          </div>
        </Link>
      </section>

      <CtaBand image="/event006.webp" />
    </>
  );
}
