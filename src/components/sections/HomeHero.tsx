import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function HomeHero() {
  const t = useTranslations("Home.hero");

  return (
    <section className="relative flex h-svh min-h-[620px] items-end overflow-hidden">
      <Image
        src="/hero-image-homepage.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[60%_center]"
      />
      {/* Only a soft fade at the foot, so the title reads; the photo stays clean. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink-950/80 to-transparent"
      />

      <div className="container-luxe relative pb-14 md:pb-20">
        <h1
          className="animate-fade-up font-serif text-5xl leading-none font-light tracking-[0.2em] text-gold uppercase sm:text-6xl md:text-7xl"
          style={{ animationDelay: "200ms" }}
        >
          Rosers
        </h1>
        <p
          className="animate-fade-up mt-5 max-w-xl font-serif text-xl leading-snug font-light text-ivory md:text-2xl"
          style={{ animationDelay: "300ms" }}
        >
          {t("lead")}
        </p>
        <div
          className="animate-fade-up mt-8 flex flex-col gap-6 border-t border-gold/25 pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ animationDelay: "400ms" }}
        >
          <p className="eyebrow">{t("eyebrow")}</p>
          <ButtonLink href="/contact">{t("primaryCta")}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
