import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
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
import Image from "next/image";
import { use } from "react";

interface Service {
  key: "events" | "consulting";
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

      <section aria-label={t("services.title")} className="grid md:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.key}
            href={service.key === "events" ? "/events" : "/consulting"}
            className="group block text-center focus-visible:-outline-offset-4"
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
            <div className="px-6 pt-7 pb-12 md:pb-0 lg:px-12 lg:pt-12">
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
      <section aria-label={t("featured.title")} className="pt-10 md:pt-32">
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

      <div className="pt-20 md:pt-32">
        <Testimonials />
      </div>

      <section
        id="contact"
        className="container-luxe my-20 grid items-center gap-10 md:my-32 lg:grid-cols-[2fr_3fr] lg:gap-28"
      >
        <div>
          <Eyebrow>{cta("eyebrow")}</Eyebrow>
          <Heading className="mt-6">{cta("title")}</Heading>
          <p className="mt-6 text-xl">{cta("text")}</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
