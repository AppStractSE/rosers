"use client";

import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

interface Review {
  quote: string;
  name: string;
  role: string;
  image: string;
}

/**
 * A photograph to the edge on one half, one quote at a time on the other.
 * The names below are the index: a quote and its photograph change together,
 * crossfading, only when the reader picks one, so nothing moves on its own
 * (WCAG 2.2.2).
 */
export default function Testimonials() {
  const t = useTranslations();
  // Swedish sets both quotation marks as ”.
  const [open, close] = useLocale() === "sv" ? ["”", "”"] : ["“", "”"];
  const reviews = t.raw("Reviews") as Review[];
  const [active, setActive] = useState(0);
  // Photos load as they are first shown, plus the neighbours either side.
  const [seen, setSeen] = useState(() => new Set([0]));
  const n = reviews.length;
  const show = (i: number) => {
    setActive(i);
    setSeen((s) => new Set(s).add(i));
  };
  const go = (step: number) => show((active + step + n) % n);
  const near = (i: number) =>
    seen.has(i) || i === (active + 1) % n || i === (active - 1 + n) % n;

  return (
    <section
      aria-label={t("Home.testimonials.title")}
      className="bg-ink-850 grid lg:min-h-[min(85svh,54vw)] lg:grid-cols-2"
    >
      <div className="relative hidden aspect-4/3 md:block lg:order-2 lg:aspect-auto">
        {reviews.map(
          (review, i) =>
            near(i) && (
              <Image
                key={review.image}
                src={review.image}
                alt=""
                fill
                sizes="(min-width: 1024px) max(50vw, 90svh), 100vw"
                className={cn(
                  "ease-luxe object-cover transition-opacity duration-700",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              />
            ),
        )}
      </div>

      <div className="flex flex-col justify-center px-[max(1.25rem,5vw)] py-12 lg:py-20 lg:pr-20 xl:pr-28">
        <span
          aria-hidden="true"
          className="text-gold -ml-1 h-14 font-serif text-[5.5rem] leading-none font-light md:hidden"
        >
          {open}
        </span>
        <div className="mb-12 hidden w-fit flex-wrap items-center gap-x-6 gap-y-1 md:flex">
          {reviews.map((review, i) => (
            <button
              key={review.name}
              type="button"
              onClick={() => show(i)}
              aria-current={i === active}
              className={cn(
                "after:ease-luxe after:bg-gold relative py-3.5 font-sans text-[0.6875rem] tracking-[0.14em] uppercase transition-colors duration-700 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-500",
                i === active
                  ? "text-gold after:scale-x-100"
                  : "text-brass hover:text-gold after:scale-x-0",
              )}
            >
              {review.name}
            </button>
          ))}
        </div>
        {/* Share the quote, name and role rows so the arrows stay on the name. */}
        <div className="grid grid-rows-[auto_auto_auto]">
          <div className="col-start-1 row-span-3 row-start-1 grid grid-rows-subgrid" aria-live="polite">
            {reviews.map((review, i) => (
              <figure
                key={review.name}
                aria-hidden={i !== active}
                className={cn(
                  "ease-luxe col-start-1 row-span-3 row-start-1 grid grid-rows-subgrid transition-opacity duration-700",
                  i === active
                    ? "opacity-100"
                    : "pointer-events-none opacity-0",
                )}
              >
                <blockquote className="text-ivory mb-5 font-serif text-[clamp(1.625rem,7.2vw,2rem)] leading-[1.2] font-light tracking-[-0.012em] text-pretty md:mb-7 md:text-[clamp(1.75rem,2.9vw,3.25rem)] md:leading-[1.14] md:font-extralight md:text-gold">
                  <span className="hidden md:inline">{open}</span>
                  {review.quote}
                  <span className="hidden md:inline">{close}</span>
                </blockquote>
                <figcaption className="row-span-2 grid grid-rows-subgrid">
                  <span className="eyebrow self-center pr-22">{review.name}</span>
                  <span className="text-ivory font-serif text-lg">
                    {review.role}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <nav
            aria-label={t("Home.testimonials.title")}
            className="z-10 col-start-1 row-start-2 flex items-center justify-self-end"
          >
            <div className="-mr-3 flex items-center">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t("Common.prev")}
                className="text-brass hover:text-gold grid size-11 place-items-center transition-colors duration-500"
              >
                <ChevronLeft strokeWidth={1} size={22} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t("Common.next")}
                className="text-brass hover:text-gold grid size-11 place-items-center transition-colors duration-500"
              >
                <ChevronRight strokeWidth={1} size={22} />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
