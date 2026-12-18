import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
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
  const cta = useTranslations("Cta");
  const events = useTranslations("Events");

  const services = t.raw("services.items") as Service[];
  const featured = (events.raw("items") as EventItem[]).slice(0, 4);

  return (
    <>
      <HomeHero />

      {/* Who we are: photo to the edge, text beside it */}
      <section id="intro" className="photo-pair grid scroll-mt-[-6rem] lg:grid-cols-2">
        <div className="relative mx-auto aspect-square max-h-[684px] w-full max-w-[900px] self-center lg:aspect-auto lg:h-full lg:min-h-[32rem]">
          <Image
            src="/bengt.webp"
            alt="Bengt Roser"
            fill
            unoptimized
            className="object-cover object-[46%_top]"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 lg:py-12 xl:px-24">
          <Emblem className="mb-8" />
          <Heading>{t("intro.title")}</Heading>
          <Prose text={t("intro.text")} className="mt-10" />
          <ArrowLink href="/about" className="mt-12 self-start">
            {t("intro.cta")}
          </ArrowLink>
        </Reveal>
      </section>

      <section aria-label={t("services.title")} className="photo-pair grid md:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.key}
            href={service.key === "events" ? "/events" : "/consulting"}
            className="group bg-ink-950 relative isolate flex min-h-[clamp(30rem,110vw,684px)] items-end justify-center px-6 pt-56 pb-12 text-center focus-visible:-outline-offset-4 md:min-h-[clamp(30rem,46vw,684px)] lg:px-12 lg:pb-20"
          >
            <Image
              src={service.image}
              alt=""
              fill
              unoptimized
              className="-z-10 [mask-image:linear-gradient(to_top,#0001,#0003_11rem,black_23rem)] object-cover"
            />
            <div>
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

      <div className="pt-28 md:pt-40">
        <Royalty flush />
      </div>

      {/* Featured events: edge-to-edge grid */}
      <section aria-label={t("featured.title")} className="pt-28 md:pt-40">
        <div className="photo-pair grid gap-y-16 md:grid-cols-2 md:gap-y-24">
          {featured.map((event) => (
            <Link
              key={event.slug}
              href={{
                pathname: "/events/[slug]",
                params: { slug: event.slug },
              }}
              className="group block"
            >
              <div className="archive-photo">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  unoptimized={event.image.endsWith(".webp")} sizes="(min-width: 1800px) 900px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-6 pt-8 text-center sm:px-12">
                <p className="eyebrow">{event.subtitle}</p>
                <h3 className="text-gold group-hover:text-brass mt-2 font-serif text-2xl font-light transition-colors md:text-3xl">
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

      {/* History */}
      <section className="pt-28 md:pt-40">
        <div className="archive-photo">
          <Image
            src="/skara-stadshotell.webp"
            alt="Skara Stadshotell"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
        <Reveal className="container-luxe flex flex-col items-center pt-16 text-center md:pt-24">
          <Emblem className="mb-8" />
          <Heading>{t("history.title")}</Heading>
          <SwellRule className="mt-10" />
          <p className="text-ivory mt-8 max-w-xl font-serif text-xl leading-relaxed">
            {t("history.text")}
          </p>
          <ArrowLink
            href={{ pathname: "/about", hash: "history" }}
            className="mt-12"
          >
            {t("history.cta")}
          </ArrowLink>
        </Reveal>
      </section>

      <div className="pt-28 md:pt-40">
        <Testimonials />
      </div>

      <section
        id="contact"
        className="container-luxe my-28 grid items-center gap-16 md:my-40 lg:grid-cols-[2fr_3fr] lg:gap-28"
      >
        <div>
          <Emblem className="mb-8" />
          <Eyebrow>{cta("eyebrow")}</Eyebrow>
          <Heading className="mt-6">{cta("title")}</Heading>
          <p className="mt-6 text-xl">{cta("text")}</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
