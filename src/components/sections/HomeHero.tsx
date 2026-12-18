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
        className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink-950/85 via-ink-950/40 to-transparent"
      />

      <div className="container-luxe relative pb-12 md:pb-16">
        <h1
          className="animate-fade-up max-w-[18ch] font-serif text-[2.75rem] leading-[1.02] font-extralight tracking-[-0.01em] text-balance text-gold sm:text-6xl md:text-7xl xl:text-[5.5rem]"
          style={{ animationDelay: "500ms" }}
        >
          {t("lead")}
        </h1>

        <div
          className="animate-fade-up mt-10 flex flex-col gap-6 border-t border-gold/20 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14"
          style={{ animationDelay: "800ms" }}
        >
          <div className="flex items-center gap-4">
            <Image
              src="/riksvapnet.webp"
              alt=""
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <p className="eyebrow">{t("eyebrow")}</p>
          </div>
          <ButtonLink href="/contact">{t("primaryCta")}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
