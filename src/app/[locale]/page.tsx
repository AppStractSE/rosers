import Crest from "@/components/Crest";
import ContactStrip from "@/components/sections/ContactStrip";
import Quote, { type Review } from "@/components/sections/Quote";
import RoyalWarrant from "@/components/sections/RoyalWarrant";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { events } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({
    locale: locale as Locale,
    href: "/",
    description: t("description"),
  });
}

const featured = events.slice(0, 3);

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Home");
  const e = useTranslations("Events");
  const reviews = useTranslations().raw("Reviews") as Review[];

  return (
    <>
      {/* Opening */}
      <section className="wrap flex flex-col items-center pt-16 pb-14 text-center md:pt-24 md:pb-20">
        <Crest priority className="size-20 md:size-24" />
        <p className="label mt-8 text-gold">{t("kicker")}</p>
        <h1 className="headline mt-5 max-w-4xl text-[2.375rem] leading-[1.08] sm:text-5xl md:text-[4rem]">
          {t("title")}
        </h1>
        <p className="mt-7 max-w-2xl font-serif text-[1.375rem] leading-snug text-ink-soft italic md:text-[1.625rem]">
          {t("lead")}
        </p>
      </section>

      <div className="relative h-[62svh] min-h-80 w-full md:h-[86svh]">
        <Image
          src="/hero-image-about.webp"
          alt={t("heroAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Statement */}
      <section className="wrap py-24 md:py-36">
        <p className="mx-auto max-w-4xl text-center font-serif text-[1.75rem] leading-[1.35] md:text-[2.5rem]">
          {t("statement")}
        </p>
      </section>

      {/* Intro */}
      <section className="wrap grid items-center gap-12 pb-24 md:grid-cols-12 md:gap-16 md:pb-36">
        <div className="relative aspect-4/5 md:col-span-6">
          <Image
            src="/staff003.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <h2 className="headline text-3xl md:text-4xl">{t("intro.title")}</h2>
          <Prose text={t("intro.text")} className="mt-8" />
          <Link href="/about" className="text-link mt-10">
            {t("intro.link")}
          </Link>
        </div>
      </section>

      {/* Offerings */}
      <section className="bg-paper-deep">
        <div className="wrap grid gap-16 py-24 md:grid-cols-2 md:gap-12 md:py-32 lg:gap-20">
          {(
            [
              { key: "events", href: "/events", image: "/WPkPJoYo.jpeg" },
              { key: "consulting", href: "/consulting", image: "/rosers-consulting.webp" },
            ] as const
          ).map((o) => (
            <article key={o.key}>
              <Link href={o.href} className="group block">
                <div className="relative aspect-3/2 overflow-hidden">
                  <Image
                    src={o.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.03]"
                  />
                </div>
                <h2 className="headline mt-9 text-2xl md:text-3xl">
                  {t(`offerings.${o.key}.title`)}
                </h2>
              </Link>
              <p className="mt-5 max-w-lg font-serif text-[1.25rem] leading-[1.6] text-ink-soft">
                {t(`offerings.${o.key}.text`)}
              </p>
              <Link href={o.href} className="text-link mt-8">
                {t(`offerings.${o.key}.link`)}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Selected events */}
      <section className="wrap py-24 md:py-36">
        <div className="flex flex-col items-center text-center">
          <h2 className="headline text-3xl md:text-4xl">{t("selected.title")}</h2>
        </div>
        <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
          {featured.map((ev) => (
            <Link
              key={ev.slug}
              href={{ pathname: "/events/[slug]", params: { slug: ev.slug } }}
              className="group block"
            >
              <div className="relative aspect-4/5 overflow-hidden">
                <Image
                  src={ev.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.03]"
                />
              </div>
              <p className="label mt-7 text-gold">{e(`items.${ev.slug}.place`)}</p>
              <h3 className="mt-3 font-serif text-[1.75rem] leading-tight transition-colors group-hover:text-gold">
                {e(`items.${ev.slug}.title`)}
              </h3>
              <p className="mt-1 font-serif text-lg text-ink-soft italic">
                {e(`items.${ev.slug}.subtitle`)}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-16 text-center">
          <ButtonLink href="/events" variant="outline">
            {t("selected.link")}
          </ButtonLink>
        </div>
      </section>

      <RoyalWarrant />

      {/* Quote */}
      <section className="wrap grid items-center gap-12 py-24 md:grid-cols-12 md:gap-16 md:py-36">
        <div className="relative mx-auto aspect-3/4 w-full max-w-sm md:col-span-4 md:max-w-none">
          <Image
            src="/bengt.webp"
            alt="Bengt Roser"
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
            className="object-cover"
          />
        </div>
        <Quote review={reviews[0]} className="md:col-span-7 md:col-start-6" />
      </section>

      <ContactStrip />
    </>
  );
}
