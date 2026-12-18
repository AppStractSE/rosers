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

/** Insets text from the page edge to the line of `.container-luxe`. */
const edge =
  "px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-90rem)/2+3rem))]";

/** One project of the portfolio spread: the photograph, then its caption. */
function Project({
  event,
  sizes,
  className,
  imageClass,
  inset = true,
}: {
  event: EventItem;
  sizes: string;
  className?: string;
  imageClass: string;
  /** Indent the caption from a photograph that runs to the page edge. */
  inset?: boolean;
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
      <div className={cn("pt-8", edge, !inset && "lg:px-0")}>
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
  const bySlug = (slug: string) => items.find((e) => e.slug === slug)!;
  const featured = {
    lead: bySlug("carl-philip-sofia"),
    second: bySlug("victoria-daniel"),
    panorama: bySlug("saab-gripen"),
    last: bySlug("volvo-ocean-race"),
  };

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
            className="group bg-ink-950 relative isolate flex min-h-[max(31rem,120vw)] items-end justify-center px-6 pt-56 pb-12 text-center focus-visible:-outline-offset-4 md:min-h-[max(33rem,min(70vw,85svh))] lg:px-12 lg:pb-20"
          >
            <Image
              src={service.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-10 [mask-image:linear-gradient(to_top,#0001,#0002_14rem,black_28rem)] object-cover"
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

      {/* Featured events, set like a portfolio spread under a left-aligned
          title: the royal wedding leads, the gala dinner answers it lower
          down, Saab runs panoramic across the page, and Volvo closes with its
          title set beside it. The panorama goes to Saab because it is the one
          photograph sharp enough to fill the width. */}
      <section aria-label={t("featured.title")} className="pt-28 md:pt-40">
        <Reveal className="container-luxe flex items-end justify-between gap-8">
          <div>
            <Eyebrow>{t("featured.eyebrow")}</Eyebrow>
            <Heading className="mt-6">{t("featured.title")}</Heading>
          </div>
          <ArrowLink href="/events" className="mb-2 hidden shrink-0 lg:inline-block">
            {t("featured.cta")}
          </ArrowLink>
        </Reveal>

        <div className="mt-16 grid gap-y-16 md:mt-24 lg:grid-cols-12 lg:gap-x-16">
          <Project
            event={featured.lead}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="lg:col-span-7"
            imageClass="aspect-4/5 lg:aspect-auto lg:h-[min(52vw,88svh)]"
          />
          <Project
            event={featured.second}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pr-[5vw]"
            imageClass="aspect-4/5"
            inset={false}
          />
        </div>

        <Project
          event={featured.panorama}
          sizes="100vw"
          className="mt-16 md:mt-28"
          imageClass="aspect-4/5 md:aspect-[21/9]"
        />

        <Link
          href={{
            pathname: "/events/[slug]",
            params: { slug: featured.last.slug },
          }}
          className="group mt-16 grid md:mt-28 lg:grid-cols-12 lg:gap-x-16"
        >
          <div className="relative aspect-4/5 lg:order-2 lg:col-span-7 lg:col-start-6 lg:aspect-4/3">
            <Image
              src={featured.last.image}
              alt={featured.last.title}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className={cn(edge, "pt-8 lg:order-1 lg:col-span-4 lg:col-start-1 lg:self-center lg:pt-0 lg:pr-0")}>
            <p className="eyebrow">{featured.last.subtitle}</p>
            <h3 className="text-gold group-hover:text-brass mt-4 font-serif text-4xl leading-[1.05] font-extralight transition-colors md:text-6xl">
              {featured.last.title}
            </h3>
          </div>
        </Link>

        <div className="container-luxe mt-16 lg:hidden">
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
          <Emblem className="mb-8" />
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
          <Emblem className="mb-8" />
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
