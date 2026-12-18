import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import HomeHero from "@/components/sections/HomeHero";
import { Emblem } from "@/components/ui/Ornament";
import Royalty from "@/components/sections/Royalty";
import Testimonials from "@/components/sections/Testimonials";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { Eyebrow, Heading, Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

interface Service {
  key: "events" | "consulting";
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

/** One featured project: the photograph, then its caption. */
function Project({
  event,
  sizes,
  className,
  imageClass,
}: {
  event: EventItem;
  sizes: string;
  className?: string;
  imageClass: string;
}) {
  return (
    <Link
      href={{ pathname: "/events/[slug]", params: { slug: event.slug } }}
      className={cn("group block", className)}
    >
      <div className={cn("relative", imageClass)}>
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <div className="px-6 pt-8 sm:px-12">
        <p className="eyebrow">{event.subtitle}</p>
        <h3 className="text-gold group-hover:text-brass mt-2 font-serif text-2xl font-light transition-colors md:text-3xl">
          {event.title}
        </h3>
      </div>
    </Link>
  );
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
  const cta = useTranslations("Cta");
  const events = useTranslations("Events");

  const services = t.raw("services.items") as Service[];
  const items = events.raw("items") as EventItem[];
  // The two royal weddings down the left, and on the right Pyeongchang
  // (indoors, evening light, full resolution) above Saab.
  const featured = [
    "carl-philip-sofia",
    "pyeongchang-2018",
    "victoria-daniel",
    "saab-gripen",
  ].map((slug) => items.find((e) => e.slug === slug)!);

  return (
    <>
      <HomeHero />

      <div className="py-24 md:py-32">
        <Royalty flush />
      </div>

      {/* Who we are: photo to the edge, text beside it */}
      <section id="intro" className="bg-ink-800 grid scroll-mt-[-6rem] lg:grid-cols-2">
        <div className="relative aspect-4/5 lg:aspect-auto lg:min-h-[100svh]">
          <Image
            src="/bengt.webp"
            alt="Bengt Roser"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[46%_top]"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-6 py-24 sm:px-12 lg:px-20 xl:px-28">
          <Emblem className="mb-8" />
          <Heading>{t("intro.title")}</Heading>
          <Prose text={t("intro.text")} className="mt-10" />
          <ArrowLink href="/about" className="mt-12 self-start">
            {t("intro.cta")}
          </ArrowLink>
        </Reveal>
      </section>

      <section aria-label={t("services.title")} className="grid md:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.key}
            href={service.key === "events" ? "/events" : "/consulting"}
            className="group block text-center focus-visible:-outline-offset-4"
          >
            <div className="relative aspect-4/5 md:aspect-auto md:h-[min(56vw,80svh)]">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 pt-12 pb-4 lg:px-12 lg:pt-16">
              <h2 className="text-gold group-hover:text-brass font-serif text-[clamp(2.15rem,4vw,4.5rem)] leading-none font-extralight transition-colors">
                {service.title}
              </h2>
              <p className="text-ivory mx-auto mt-4 max-w-md font-serif text-lg leading-snug text-balance lg:text-xl">
                {service.text}
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* Featured events: a left-aligned title over an edge-to-edge grid,
          its text on the same line as the captions beneath. */}
      <section aria-label={t("featured.title")} className="pt-28 md:pt-40">
        <Reveal className="flex items-end justify-between gap-8 px-6 sm:px-12">
          <div>
            <Eyebrow>{t("featured.eyebrow")}</Eyebrow>
            <Heading className="mt-6">{t("featured.title")}</Heading>
          </div>
          <ArrowLink href="/events" className="mb-2 hidden shrink-0 lg:inline-block">
            {t("featured.cta")}
          </ArrowLink>
        </Reveal>

        <div className="mt-16 grid gap-y-16 md:mt-24 md:grid-cols-2 md:gap-y-24">
          {featured.map((event) => (
            <Project
              key={event.slug}
              event={event}
              sizes="(min-width: 768px) 50vw, 100vw"
              imageClass="aspect-4/5 md:aspect-auto md:h-[min(48vw,70svh)]"
            />
          ))}
        </div>

        <div className="mt-16 px-6 sm:px-12 lg:hidden">
          <ArrowLink href="/events">{t("featured.cta")}</ArrowLink>
        </div>
      </section>

      <div className="pt-28 md:pt-40">
        <Testimonials />
      </div>

      <section
        id="contact"
        className="container-luxe my-28 grid items-center gap-16 md:my-40 lg:grid-cols-[2fr_3fr] lg:gap-28"
      >
        <div>
          <Eyebrow>{cta("eyebrow")}</Eyebrow>
          <Heading className="mt-6">{cta("title")}</Heading>
          <p className="mt-6 text-xl">{cta("text")}</p>
        </div>
        <ContactForm />
      </section>

      {/* History: the mirror of "who we are", text beside a photo to the edge */}
      <section className="bg-ink-800 grid lg:grid-cols-2">
        <div className="relative aspect-4/5 lg:order-2 lg:aspect-auto lg:min-h-[100svh]">
          <Image
            src="/bengt001.webp"
            alt="Bengt Roser"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-6 py-24 sm:px-12 lg:px-20 xl:px-28">
          <Eyebrow>{t("history.eyebrow")}</Eyebrow>
          <Heading className="mt-6">{t("history.title")}</Heading>
          <p className="text-ivory mt-10 max-w-md font-serif text-xl leading-relaxed">
            {t("history.text")}
          </p>
          <ArrowLink
            href={{ pathname: "/about", hash: "history" }}
            className="mt-12 self-start"
          >
            {t("history.cta")}
          </ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
