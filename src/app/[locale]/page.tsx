import Reveal from "@/components/Reveal";
import HomeHero from "@/components/sections/HomeHero";
import Royalty from "@/components/sections/Royalty";
import Testimonials from "@/components/sections/Testimonials";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { Eyebrow, Heading, Prose } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import EventGallery, {
  type EventItem,
} from "@/components/sections/EventGallery";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { contact } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { use } from "react";

interface Service {
  key: "events" | "consulting";
  eyebrow: string;
  title: string;
  text: string;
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
  const contactT = useTranslations("Contact");
  const events = useTranslations("Events");

  const services = t.raw("services.items") as Service[];
  const items = events.raw("items") as EventItem[];
  // The two royal weddings down the left, and on the right Pyeongchang
  // (indoors, evening light) above the Shanghai pavilion at night.
  const featured = [
    "carl-philip-sofia",
    "pyeongchang-2018",
    "victoria-daniel",
    "expo-2010-shanghai",
  ].map((slug) => items.find((e) => e.slug === slug)!);

  return (
    <>
      <HomeHero />

      <div className="py-16 md:py-28">
        <Royalty flush />
      </div>

      {/* Who we are: photo to the edge, text beside it */}
      <section id="intro" className="bg-ink-800 grid lg:grid-cols-2">
        <div className="relative aspect-4/5 lg:aspect-auto lg:min-h-[min(100svh,64vw)]">
          <Image
            src="/bengt.webp"
            alt="Bengt Roser"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[46%_top]"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20 xl:px-28">
          <Heading>{t("intro.title")}</Heading>
          <Prose text={t("intro.text")} className="mt-6 md:mt-9" />
          <ArrowLink href="/about" className="mt-6 self-start md:mt-10">
            {t("intro.cta")}
          </ArrowLink>
        </Reveal>
      </section>

      {/* One line introducing the two halves below, signed with the
          emblem at the far right, as on a menu card. */}
      <Reveal className="container-luxe flex items-center justify-between gap-8 py-16 md:py-24">
        <div className="max-w-xl">
          <Eyebrow>{t("services.eyebrow")}</Eyebrow>
          <p className="text-ivory mt-4 font-serif text-lg leading-relaxed md:text-xl">
            {t("services.text")}
          </p>
        </div>
        <Image
          src="/rosers_logo.svg"
          alt=""
          aria-hidden
          width={80}
          height={80}
          className="size-12 shrink-0 md:size-20"
        />
      </Reveal>

      <section aria-label={t("services.title")} className="grid md:grid-cols-2 md:gap-px">
        {services.map((service) => (
          <Link
            key={service.key}
            href={service.key === "events" ? "/events" : "/consulting"}
            className="group block focus-visible:-outline-offset-4"
          >
            <div className="relative aspect-5/4 md:aspect-auto md:h-[min(56vw,80svh)]">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-start justify-between gap-6 px-6 pt-6 pb-12 md:px-[5vw] md:pt-9 md:pb-0">
              <div>
                <p className="eyebrow">{service.eyebrow}</p>
                <h2 className="text-gold group-hover:text-brass mt-3 font-serif text-[clamp(1.9rem,3vw,3.25rem)] leading-[1.05] font-extralight transition-colors">
                  {service.title}
                </h2>
                <p className="text-ivory mt-4 max-w-md font-serif text-lg leading-snug">
                  {service.text}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden
                strokeWidth={1}
                className="text-gold ease-luxe mt-8 size-6 shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:mt-10"
              />
            </div>
          </Link>
        ))}
      </section>

      {/* The voices: a pause between the two image grids. */}
      <div className="pt-20 md:pt-32">
        <Testimonials />
      </div>

      {/* Featured events: a left-aligned title over an edge-to-edge grid,
          its text on the same line as the captions beneath. */}
      <section aria-label={t("featured.title")} className="pt-20 md:pt-32">
        <Reveal className="flex items-end justify-between gap-8 px-6 md:px-[5vw]">
          <Heading>{t("featured.title")}</Heading>
          <ArrowLink
            href="/events"
            className="mb-2 hidden shrink-0 md:inline-block"
          >
            {t("featured.cta")}
          </ArrowLink>
        </Reveal>

        <div className="mt-9 md:mt-16">
          <EventGallery items={featured} />
        </div>

        <div className="mt-8 px-6 md:hidden">
          <ArrowLink href="/events">{t("featured.cta")}</ArrowLink>
        </div>
      </section>


      {/* Contact: an invitation rather than a form, as on a card. */}
      <section
        id="contact"
        className="border-brass/15 mt-20 border-t md:mt-32"
      >
        <Reveal className="container-luxe grid gap-12 py-20 md:py-32 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow>{cta("eyebrow")}</Eyebrow>
            <Heading className="mt-6">{cta("title")}</Heading>
            <p className="text-ivory mt-6 font-serif text-xl">{cta("text")}</p>
          </div>
          <dl className="space-y-7 lg:col-span-5 lg:col-start-8">
            <div>
              <dt className="eyebrow">{contactT("email")}</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${contact.email}`}
                  className="text-gold hover:text-brass font-serif text-2xl transition-colors md:text-3xl"
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">{contactT("phone")}</dt>
              <dd className="mt-2">
                <a
                  href={contact.phoneHref}
                  className="text-gold hover:text-brass font-serif text-2xl transition-colors md:text-3xl"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div className="pt-3">
              <ArrowLink href="/contact">{cta("button")}</ArrowLink>
            </div>
          </dl>
        </Reveal>
      </section>
    </>
  );
}
