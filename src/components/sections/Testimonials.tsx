"use client";

import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

interface Review {
  quote: string;
  name: string;
  role: string;
}

const INTERVAL = 9000;

/**
 * One quote at a time in large type, with nothing around it but space and a
 * small caption. The quotes turn over slowly on their own (paused while the
 * reader hovers or focuses them); the names below double as a quiet index.
 */
export default function Testimonials() {
  const t = useTranslations();
  const reviews = t.raw("Reviews") as Review[];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(
      () => setActive((i) => (i + 1) % reviews.length),
      INTERVAL,
    );
    return () => clearTimeout(id);
  }, [active, paused, reviews.length]);

  return (
    <section
      aria-label={t("Home.testimonials.title")}
      className="container-luxe flex flex-col items-center py-12 text-center md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Every quote shares one grid cell, so the block keeps the height of
          the longest quote and nothing below it moves when they change. */}
      <div className="grid w-full max-w-5xl" aria-live="polite">
        {reviews.map((review, i) => (
          <figure
            key={review.name}
            aria-hidden={i !== active}
            className={cn(
              "ease-luxe col-start-1 row-start-1 flex flex-col items-center self-end transition-opacity duration-[1600ms]",
              i === active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <blockquote className="text-gold font-serif text-[clamp(1.875rem,4.2vw,4.25rem)] leading-[1.12] font-extralight tracking-[-0.015em] text-balance">
              “{review.quote}”
            </blockquote>
            <figcaption className="mt-10 md:mt-12">
              <span className="eyebrow block">{review.name}</span>
              <span className="text-ivory mt-3 block font-serif text-lg">
                {review.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <nav
        aria-label={t("Home.testimonials.title")}
        className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 md:mt-16"
      >
        {reviews.map((review, i) => (
          <button
            key={review.name}
            type="button"
            onClick={() => setActive(i)}
            aria-current={i === active}
            className={cn(
              "after:ease-luxe after:bg-gold relative pb-2 font-sans text-[0.625rem] tracking-[0.28em] uppercase transition-colors duration-700 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-[1200ms]",
              i === active
                ? "text-gold after:scale-x-100"
                : "text-gold/50 hover:text-gold after:scale-x-0",
            )}
          >
            {review.name}
          </button>
        ))}
      </nav>
    </section>
  );
}
