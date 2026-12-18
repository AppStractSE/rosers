import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import HomeHero from "@/components/sections/HomeHero";
import Royalty from "@/components/sections/Royalty";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { Eyebrow, Heading, Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { ArrowUpRight } from "lucide-react";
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
  const common = useTranslations("Common");

  const services = t.raw("services.items") as Service[];
  const featured = (events.raw("items") as EventItem[]).slice(0, 4);

  return (
    <>
      <HomeHero />

      <div id="main-content">
        <Stats />
      </div>

      {/* Who we are */}
      <section className="container-luxe py-24 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="relative lg:col-span-5">
            <div className="relative aspect-4/5 overflow-hidden bg-ink-800">
              <Image
                src="/bengt.webp"
                alt="Bengt Roser"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute -right-4 -bottom-4 -z-10 h-full w-full border border-brass/30 md:-right-6 md:-bottom-6"
            />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>{t("intro.eyebrow")}</Eyebrow>
            <Heading className="mt-6">{t("intro.title")}</Heading>
            <Prose text={t("intro.text")} className="mt-10" />
            <ArrowLink href="/about" className="mt-12">
              {t("intro.cta")}
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="container-luxe pb-24 md:pb-36">
        <Reveal className="mb-14 md:mb-20">
          <Eyebrow>{t("services.eyebrow")}</Eyebrow>
          <Heading className="mt-6 max-w-3xl">{t("services.title")}</Heading>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {services.map((service, i) => (
            <Reveal key={service.key} delay={i * 150}>
              <Link
                href={service.key === "events" ? "/events" : "/consulting"}
                className="group relative flex aspect-4/5 flex-col justify-end overflow-hidden bg-ink-800 p-7 sm:aspect-5/6 md:p-10 lg:aspect-4/5"
              >
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.8s] ease-luxe group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/40 to-transparent transition-opacity duration-700 group-hover:opacity-90"
                />
                <div className="pointer-events-none absolute inset-4 border border-ivory/0 transition-colors duration-700 group-hover:border-ivory/15" />
                <div className="relative">
                  <p className="eyebrow">{service.eyebrow}</p>
                  <h3 className="mt-4 font-serif text-4xl font-extralight text-gold md:text-5xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-md font-serif text-lg text-ivory/75">
                    {service.text}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-3 font-sans text-xs tracking-[0.24em] text-gold uppercase">
                    {common("readMore")}
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.25}
                      className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Royalty />

      {/* Featured events */}
      <section className="container-luxe py-24 md:py-36">
        <Reveal className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <Eyebrow>{t("featured.eyebrow")}</Eyebrow>
            <Heading className="mt-6 max-w-3xl">{t("featured.title")}</Heading>
          </div>
          <ArrowLink href="/events" className="shrink-0">
            {t("featured.cta")}
          </ArrowLink>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          {featured.map((event, i) => (
            <Reveal
              key={event.slug}
              delay={(i % 2) * 150}
              className={cn(
                i === 0 && "md:col-span-7",
                i === 1 && "md:col-span-5",
                i === 2 && "md:col-span-5",
                i === 3 && "md:col-span-7",
              )}
            >
              <Link
                href={{ pathname: "/events", hash: event.slug }}
                className="group block"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-ink-800 md:aspect-auto md:h-[26rem] lg:h-[34rem]">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover transition-transform duration-[1.8s] ease-luxe group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-ink-950/10 transition-colors duration-700 group-hover:bg-ink-950/0"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow">{event.subtitle}</p>
                    <h3 className="mt-2 font-serif text-2xl font-light text-ivory transition-colors duration-500 group-hover:text-gold md:text-3xl">
                      {event.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={1}
                    className="mt-1 size-6 shrink-0 text-brass transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* History teaser */}
      <section className="relative overflow-hidden border-y border-brass/15 bg-ink-850">
        <div className="container-luxe grid items-center gap-14 py-24 md:py-36 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-6">
            <span
              aria-hidden
              className="pointer-events-none block font-serif text-[9rem] leading-none font-extralight text-transparent select-none [-webkit-text-stroke:1px_rgba(175,143,110,0.45)] sm:text-[13rem] xl:text-[17rem]"
            >
              1966
            </span>
            <div className="relative -mt-12 ml-auto aspect-4/3 w-4/5 overflow-hidden sm:-mt-20 xl:-mt-28">
              <Image
                src="/skara-stadshotell.webp"
                alt="Skara Stadshotell"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>{t("history.eyebrow")}</Eyebrow>
            <Heading className="mt-6">{t("history.title")}</Heading>
            <Prose text={t("history.text")} className="mt-10" />
            <ArrowLink
              href={{ pathname: "/about", hash: "history" }}
              className="mt-12"
            >
              {t("history.cta")}
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      <Testimonials />

      <CtaBand />
    </>
  );
}
