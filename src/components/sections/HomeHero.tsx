import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function HomeHero() {
  const t = useTranslations("Home.hero");

  return (
    <section className="relative flex min-h-[640px] h-svh items-end overflow-hidden">
      <Image
        src="/hero-image-homepage.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[60%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-ink-900/90 via-ink-900/20 to-ink-950/30"
      />

      <div className="container-luxe relative pb-20 md:pb-28">
        <p className="eyebrow animate-fade-up" style={{ animationDelay: "200ms" }}>
          {t("eyebrow")}
        </p>
        <h1
          className="animate-fade-up mt-6 font-serif text-6xl leading-none font-extralight tracking-[0.12em] text-gold uppercase sm:text-7xl md:text-8xl xl:text-[8.5rem]"
          style={{ animationDelay: "350ms" }}
        >
          Rosers
        </h1>
        <ButtonLink
          href="/contact"
          className="animate-fade-up mt-12"
        >
          {t("primaryCta")}
        </ButtonLink>
      </div>
    </section>
  );
}
