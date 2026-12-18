import ContactStrip from "@/components/sections/ContactStrip";
import { PageIntro } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { events } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { use } from "react";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/events">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Events" });
  return pageMetadata({
    locale: locale as Locale,
    href: "/events",
    title: t("meta.title"),
    description: t("meta.description"),
    image: events[0].image,
  });
}

export default function EventsPage({ params }: PageProps<"/[locale]/events">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Events");
  const [first, ...rest] = events;

  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />

      <section className="wrap pb-24 md:pb-36">
        <p className="mx-auto max-w-3xl text-center font-serif text-[1.25rem] leading-[1.6] text-ink-soft md:text-[1.375rem]">
          {t("intro")}
        </p>

        {/* First event, wide */}
        <EventCard slug={first.slug} image={first.image} wide className="mt-20 md:mt-28" />

        <div className="mt-20 grid gap-x-10 gap-y-20 md:mt-28 md:grid-cols-2 lg:gap-x-16 lg:gap-y-28">
          {rest.map((ev) => (
            <EventCard
              key={ev.slug}
              slug={ev.slug}
              image={ev.image}
            />
          ))}
        </div>
      </section>

      <ContactStrip />
    </>
  );
}

function EventCard({
  slug,
  image,
  wide,
  className,
}: {
  slug: string;
  image: string;
  wide?: boolean;
  className?: string;
}) {
  const t = useTranslations("Events.items");
  return (
    <Link
      href={{ pathname: "/events/[slug]", params: { slug } }}
      className={cn("group block", className)}
    >
      <div className={cn("relative overflow-hidden", wide ? "aspect-4/5 sm:aspect-16/9" : "aspect-4/5")}>
        <Image
          src={image}
          alt={t(`${slug}.imageAlt`)}
          fill
          sizes={wide ? "100vw" : "(min-width: 768px) 45vw, 100vw"}
          className="object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className={cn("mt-8", wide && "md:flex md:items-baseline md:justify-between md:gap-10")}>
        <div>
          <p className="label text-gold">{t(`${slug}.place`)}</p>
          <h2
            className={cn(
              "mt-3 font-serif leading-tight transition-colors group-hover:text-gold",
              wide ? "text-[2rem] md:text-[2.75rem]" : "text-[1.75rem] md:text-[2rem]",
            )}
          >
            {t(`${slug}.title`)}
          </h2>
          <p className="mt-1 font-serif text-lg text-ink-soft italic md:text-xl">
            {t(`${slug}.subtitle`)}
          </p>
        </div>
      </div>
    </Link>
  );
}
