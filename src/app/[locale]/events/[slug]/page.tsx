import ContactStrip from "@/components/sections/ContactStrip";
import { Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { events, getEvent } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use } from "react";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    events.map((e) => ({ locale, slug: e.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/events/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  const t = await getTranslations({ locale, namespace: "Events.items" });
  const description = t(`${slug}.description`).split(/\n\n/)[0];
  return pageMetadata({
    locale: locale as Locale,
    href: { pathname: "/events/[slug]", params: { slug } },
    title: t(`${slug}.title`),
    description,
    image: event.image,
  });
}

export default function EventPage({
  params,
}: PageProps<"/[locale]/events/[slug]">) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const event = getEvent(slug);
  if (!event) notFound();

  const t = useTranslations("Events");
  const item = (key: string) => t(`items.${slug}.${key}`);
  const next = (key: string) => t(`items.${event.next.slug}.${key}`);

  return (
    <>
      <article>
        <header className="wrap pt-14 pb-14 text-center md:pt-20 md:pb-20">
          <Link href="/events" className="text-link text-ink-soft">
            {t("back")}
          </Link>
          <p className="label mt-14 text-gold md:mt-20">{item("place")}</p>
          <h1 className="headline mx-auto mt-5 max-w-4xl text-[2.25rem] leading-[1.1] sm:text-5xl md:text-6xl">
            {item("title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-[1.375rem] text-ink-soft italic md:text-[1.625rem]">
            {item("subtitle")}
          </p>
        </header>

        <div className="wrap">
          <div className="relative aspect-4/5 sm:aspect-16/9">
            <Image
              src={event.image}
              alt={item("imageAlt")}
              fill
              priority
              sizes="(min-width: 84rem) 80rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="wrap py-20 md:py-28">
          <Prose
            text={item("description")}
            className="mx-auto max-w-2xl [&>p:first-child]:text-ink md:[&>p:first-child]:text-[1.625rem]"
          />
        </div>
      </article>

      {/* Next event */}
      <aside className="bg-paper-deep">
        <Link
          href={{ pathname: "/events/[slug]", params: { slug: event.next.slug } }}
          className="group wrap grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-24"
        >
          <div className="relative aspect-3/2 overflow-hidden">
            <Image
              src={event.next.image}
              alt=""
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.03]"
            />
          </div>
          <div>
            <p className="label text-ink-soft">{t("next")}</p>
            <p className="mt-5 font-serif text-[2rem] leading-tight transition-colors group-hover:text-gold md:text-[2.75rem]">
              {next("title")}
            </p>
            <p className="mt-2 font-serif text-xl text-ink-soft italic">
              {next("subtitle")}
            </p>
          </div>
        </Link>
      </aside>

      <ContactStrip />
    </>
  );
}
