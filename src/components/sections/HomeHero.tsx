"use client";

import { linkClass } from "@/components/ui/ButtonLink";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

const photos = [
  "/hero-image-homepage.webp",
  "/photos/canapes.webp",
  "/hero-image-global-events.webp",
];

export default function HomeHero() {
  const t = useTranslations("Home.hero");
  const common = useTranslations("Common");
  const [index, setIndex] = useState(0);

  return (
    <section className="hero bg-ink-950 text-gold relative isolate grid min-h-svh overflow-hidden">
      <div className="hero-photo -z-10">
        <Image
          key={index}
          src={photos[index]}
          alt=""
          fill
          preload={index === 0}
          loading={index === 0 ? undefined : "eager"}
          sizes="100vw"
          data-slide={index}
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
          <ArrowRight
            aria-hidden
            className="ml-5 inline-block size-5"
            strokeWidth={1.2}
          />
        </a>
      </div>

      <div className="relative flex items-center justify-between pb-[5svh]">
        <div className="flex items-center gap-2 md:gap-5">
          <Image
            src="/riksvapnet.webp"
            alt=""
            width={64}
            height={64}
            className="xs:size-11 size-9 md:size-15"
          />
          <p className="max-w-28 font-sans text-[0.58rem] leading-relaxed tracking-[0.2em] uppercase md:max-w-none md:text-[0.68rem] md:tracking-[0.26em]">
            {t("eyebrow")}
          </p>
        </div>
        <a
          href="#intro"
          aria-label={common("readMore")}
          className="absolute left-1/2 hidden -translate-x-1/2 p-3 transition-transform hover:translate-y-1 lg:block"
        >
          <ArrowDown strokeWidth={1} size={28} />
        </a>
        <div className="-mr-2 flex items-center gap-1 md:gap-5">
          <button
            type="button"
            className="hover:text-brass p-2"
            aria-label={common("prev")}
            onClick={() =>
              setIndex((index + photos.length - 1) % photos.length)
            }
          >
            <ArrowLeft strokeWidth={1.1} />
          </button>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="flex items-center gap-2 font-sans text-[0.675rem] tracking-[0.16em] md:gap-4"
          >
            0{index + 1}
            <span className="max-xs:hidden bg-gold/35 h-px w-8 md:w-24">
              <span
                className="bg-gold block h-full transition-[width] duration-700"
                style={{ width: ((index + 1) / photos.length) * 100 + "%" }}
              />
            </span>
            <span className="xs:sr-only"> / </span>0{photos.length}
          </div>
          <button
            type="button"
            className="hover:text-brass p-2"
            aria-label={common("next")}
            onClick={() => setIndex((index + 1) % photos.length)}
          >
            <ArrowRight strokeWidth={1.1} />
          </button>
        </div>
      </div>
    </section>
  );
}
