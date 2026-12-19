import { linkClass } from "@/components/ui/ButtonLink";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function HomeHero() {
  const t = useTranslations("Home.hero");
  return (
    <section className="hero bg-ink-900 text-gold relative isolate grid overflow-hidden">
      <div className="hero-photo -z-10">
        <Image
          src="/hero-image-homepage.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 767px) 124vw, max(100vw, 150svh)"
          className="animate-fade-in object-cover"
        />
      </div>

      <div className="hero-copy">
        <h1 className="animate-fade-up font-extralight tracking-[-0.012em] text-balance">
          {t("lead")}
        </h1>
        <p className="animate-fade-up text-ivory mt-4 max-w-[16em] text-lg leading-[1.4] md:max-w-[26em] md:leading-snug font-normal text-balance [animation-delay:120ms] md:text-xl">
          {t("text")}
        </p>
        <Link
          href="/contact"
          className={
            linkClass + " animate-fade-up mt-5 [animation-delay:220ms]"
          }
        >
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
