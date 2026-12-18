import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function HomeHero() {
  const t = useTranslations("Home.hero");
  const common = useTranslations("Common");

  return (
    <section className="relative flex min-h-[640px] h-svh items-end overflow-hidden">
      <Image
        src="/hero-image-homepage.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="animate-ken-burns object-cover object-[60%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-ink-900 via-ink-900/50 to-ink-950/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-ink-950/80 via-ink-950/30 to-transparent"
      />

      <div className="container-luxe relative pb-20 md:pb-28">
        <p
          className="eyebrow animate-fade-up flex items-center gap-4"
          style={{ animationDelay: "200ms" }}
        >
          <span aria-hidden className="h-px w-10 bg-brass" />
          {t("eyebrow")}
        </p>
        <h1
          className="animate-fade-up mt-6 max-w-5xl font-serif text-[2.75rem] leading-[1] font-extralight tracking-[-0.015em] text-gold xs:text-5xl sm:text-6xl md:text-7xl xl:text-[6.5rem]"
          style={{ animationDelay: "350ms" }}
        >
          {t("title")}
        </h1>
        <p
          className="animate-fade-up mt-8 max-w-xl font-serif text-lg leading-relaxed text-ivory/80 md:text-xl"
          style={{ animationDelay: "550ms" }}
        >
          {t("description")}
        </p>
        <div
          className="animate-fade-up mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:gap-4"
          style={{ animationDelay: "750ms" }}
        >
          <ButtonLink href="/contact">{t("primaryCta")}</ButtonLink>
          <ButtonLink href="/events" variant="outline">
            {t("secondaryCta")}
          </ButtonLink>
        </div>
      </div>

      <a
        href="#main-content"
        className="absolute right-8 bottom-10 hidden flex-col items-center gap-4 md:flex"
      >
        <span className="font-sans text-[0.5625rem] tracking-[0.3em] text-ivory/60 uppercase [writing-mode:vertical-rl]">
          {common("scrollDown")}
        </span>
        <span className="relative block h-16 w-px overflow-hidden bg-ivory/15">
          <span className="animate-scroll-line absolute inset-0 bg-gold" />
        </span>
      </a>
    </section>
  );
}
