import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function HomeHero() {
  const t = useTranslations("Home.hero");

  return (
    <section className="relative flex h-svh min-h-[640px] items-end overflow-hidden bg-ink-950">
      <Image
        src="/hero-image-homepage.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="animate-fade-in object-cover object-[60%_center]"
      />
      {/* A soft fade at the foot only, so the type reads; the photo stays clean. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-ink-950/90 via-ink-950/45 to-transparent"
      />

      <div className="container-luxe relative pb-8 md:pb-10">
        <h1
          className="animate-fade-up max-w-[18ch] font-serif text-[2.75rem] leading-[1.02] font-extralight tracking-[-0.01em] text-balance text-gold sm:text-6xl md:text-7xl xl:text-[5.5rem]"
          style={{ animationDelay: "550ms" }}
        >
          {t("lead")}
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-lg font-serif text-lg leading-relaxed text-ivory md:text-xl"
          style={{ animationDelay: "700ms" }}
        >
          {t("text")}
        </p>

        <ButtonLink href="/contact" className="animate-fade-up mt-10">
          {t("cta")}
        </ButtonLink>

        {/* Royal warrant, closing the hero. */}
        <div className="animate-fade-up mt-16 flex items-center gap-3 md:mt-20">
          <Image
            src="/riksvapnet.webp"
            alt=""
            width={32}
            height={32}
            className="h-8 w-auto"
          />
          <p className="eyebrow">{t("eyebrow")}</p>
        </div>
      </div>
    </section>
  );
}
