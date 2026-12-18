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
          sizes="100vw"
          className="animate-fade-in object-cover"
        />
      </div>

      <div className="hero-copy">
        <h1 className="animate-fade-up font-extralight tracking-[-0.025em]">
          {t("lead")}
        </h1>
        <p className="animate-fade-up text-ivory mt-6 max-w-[19em] text-xl leading-[1.4] font-light text-balance [animation-delay:120ms] md:text-[clamp(1.25rem,1.65vw,1.75rem)]">
          {t("text")}
        </p>
        <a
          href="#contact"
          className={
            linkClass + " animate-fade-up mt-9 [animation-delay:220ms]"
          }
        >
          {t("cta")}
        </a>
      </div>

      <div className="flex items-center gap-3 pb-[5svh] md:gap-5">
        <Image
          src="/riksvapnet.webp"
          alt=""
          width={64}
          height={64}
          className="xs:size-11 size-9 md:size-15"
        />
        <p className="font-sans text-[0.58rem] leading-relaxed tracking-[0.2em] uppercase md:max-w-none md:text-[0.68rem] md:tracking-[0.26em]">
          {t("eyebrow")}
        </p>
      </div>
    </section>
  );
}
