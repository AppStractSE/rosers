import { linkClass } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function HomeHero() {
  const t = useTranslations("Home.hero");
  return (
    <section className="hero bg-ink-950 text-gold relative isolate grid min-h-svh overflow-hidden">
      <div className="hero-photo -z-10">
        <Image
          src="/hero-image-homepage.webp"
          alt=""
          fill
          preload
          sizes="(max-aspect-ratio: 1/1) 126vw, max(100vw, 175svh)"
          className="animate-fade-in object-cover"
        />
      </div>

      <div className="hero-copy">
        <h1 className="animate-fade-up font-extralight tracking-[-0.012em]">
          {t("lead")}
        </h1>
        <p className="animate-fade-up text-ivory mt-3 max-w-[26em] text-lg leading-snug font-light text-balance [animation-delay:120ms] md:text-xl">
          {t("text")}
        </p>
        <a
          href="#contact"
          className={
            linkClass + " animate-fade-up mt-7 [animation-delay:220ms]"
          }
        >
          {t("cta")}
        </a>
      </div>

      <div className="flex items-center gap-3 pb-[4svh]">
        <Image
          src="/riksvapnet.webp"
          alt=""
          width={64}
          height={64}
          className="size-9 md:size-11"
        />
        <p className="font-sans text-[0.58rem] leading-relaxed tracking-[0.2em] uppercase md:text-[0.625rem] md:tracking-[0.22em]">
          {t("eyebrow")}
        </p>
      </div>
    </section>
  );
}
