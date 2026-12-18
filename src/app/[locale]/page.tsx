import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import HomeHero from "@/components/sections/HomeHero";
import { SwellRule } from "@/components/ui/MenuCard";
import { Emblem } from "@/components/ui/Ornament";
import Royalty from "@/components/sections/Royalty";
import Testimonials from "@/components/sections/Testimonials";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { Eyebrow, Heading, Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

interface Service {
  key: "events" | "consulting";
  eyebrow: string;
  title: string;
  text: string;
  image: string;
}

interface EventItem {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
}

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

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Home");
  const events = useTranslations("Events");

  const services = t.raw("services.items") as Service[];
  const featured = (events.raw("items") as EventItem[]).slice(0, 4);

  return (
    <>
      <HomeHero />

      {/* Who we are: photo to the edge, text beside it */}
      <section className="grid lg:grid-cols-2">
        <div className="relative aspect-4/5 lg:aspect-auto lg:min-h-[100svh]">
          <Image
            src="/photos/bengt-portrait.webp"
            alt="Bengt Roser"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-6 py-24 sm:px-12 lg:px-20 xl:px-28">
          <Emblem className="mb-8" />
          <Eyebrow>{t("intro.eyebrow")}</Eyebrow>
          <Heading className="mt-6">{t("intro.title")}</Heading>
          <Prose text={t("intro.text")} className="mt-10" />
          <ArrowLink href="/about" className="mt-12 self-start">
            {t("intro.cta")}
          </ArrowLink>
        </Reveal>
      </section>


      {/* Services: two full-height photos side by side */}
      <section className="pt-28 md:pt-40">
        <Emblem className="mx-auto mb-8" />
        <Reveal className="container-luxe mb-16 flex flex-col items-center text-center md:mb-24">
          <Eyebrow>{t("services.eyebrow")}</Eyebrow>
          <Heading className="mx-auto mt-6 max-w-3xl">{t("services.title")}</Heading>
          <SwellRule className="mt-10" />
        </Reveal>
        <div className="grid md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.key}
              href={service.key === "events" ? "/events" : "/consulting"}
              className="group block"
            >
              <div className="relative aspect-4/5 md:aspect-auto md:h-[90svh]">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-6 pt-10 pb-4 text-center sm:px-12">
                <p className="eyebrow">{service.eyebrow}</p>
                <h3 className="mt-4 font-serif text-4xl font-extralight text-gold transition-colors group-hover:text-brass md:text-5xl">
                  {service.title}
                </h3>
                <p className="mx-auto mt-4 max-w-md font-serif text-lg text-ivory">
                  {service.text}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="pt-28 md:pt-40">
        <Royalty flush />
      </div>

      {/* Featured events: edge-to-edge grid */}
      <section className="pt-28 md:pt-40">
        <Emblem className="mx-auto mb-8" />
        <Reveal className="container-luxe mb-16 flex flex-col items-center text-center md:mb-24">
          <Eyebrow>{t("featured.eyebrow")}</Eyebrow>
          <Heading className="mx-auto mt-6 max-w-3xl">{t("featured.title")}</Heading>
          <SwellRule className="mt-10" />
        </Reveal>
        <div className="grid gap-y-16 md:grid-cols-2 md:gap-y-24">
          {featured.map((event) => (
            <Link
              key={event.slug}
              href={{ pathname: "/events/[slug]", params: { slug: event.slug } }}
              className="group block"
            >
              <div className="relative aspect-4/5 md:aspect-auto md:h-[80svh]">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-6 pt-8 text-center sm:px-12">
                <p className="eyebrow">{event.subtitle}</p>
                <h3 className="mt-3 font-serif text-3xl font-light text-gold transition-colors group-hover:text-brass md:text-4xl">
                  {event.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-20 text-center md:mt-28">
          <ArrowLink href="/events">{t("featured.cta")}</ArrowLink>
        </div>
      </section>

      {/* History: one full-width photo, text below */}
      <section className="pt-28 md:pt-40">
        <div className="relative h-[70svh] w-full md:h-[90svh]">
          <Image
            src="/skara-stadshotell.webp"
            alt="Skara Stadshotell"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <Reveal className="container-luxe flex flex-col items-center pt-16 text-center md:pt-24">
          <Emblem className="mb-8" />
          <Eyebrow>{t("history.eyebrow")}</Eyebrow>
          <Heading className="mt-6">{t("history.title")}</Heading>
          <SwellRule className="mt-10" />
          <p className="mt-8 max-w-xl font-serif text-xl leading-relaxed text-ivory">
            {t("history.text")}
          </p>
          <ArrowLink href={{ pathname: "/about", hash: "history" }} className="mt-12">
            {t("history.cta")}
          </ArrowLink>
        </Reveal>
      </section>

      <div className="pt-28 md:pt-40">
        <Testimonials flush />
      </div>

      <div className="pt-28 md:pt-40">
        <CtaBand flush />
      </div>
    </>
  );
}
