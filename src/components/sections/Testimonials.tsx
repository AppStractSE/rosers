"use client";

import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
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
  const reviews = t.raw("Reviews") as Review[];
  const [active, setActive] = useState(0);
  const go = (step: number) =>
    setActive((i) => (i + step + reviews.length) % reviews.length);

  return (
    <section
      aria-label={t("Home.testimonials.title")}
      className="bg-ink-800 grid lg:min-h-[100svh] lg:grid-cols-2"
    >
      <div className="relative aspect-4/3 lg:aspect-auto">
        {reviews.map((review, i) => (
          <Image
            key={review.image}
            src={review.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={cn(
              "ease-luxe object-cover transition-opacity duration-[1600ms]",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      <div className="flex flex-col justify-center px-6 py-24 sm:px-12 lg:px-20 xl:px-28">
        {/* Every quote shares one grid cell, so the block keeps the height of
            the longest quote and nothing below it moves when they change. */}
        <div className="grid" aria-live="polite">
          {reviews.map((review, i) => (
            <figure
              key={review.name}
              aria-hidden={i !== active}
              className={cn(
                "ease-luxe col-start-1 row-start-1 self-end transition-opacity duration-[1600ms]",
                i === active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <blockquote className="text-gold font-serif text-[clamp(1.75rem,2.9vw,3.25rem)] leading-[1.14] font-extralight tracking-[-0.012em] text-pretty">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-10">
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
          className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-20"
        >
          <div className="order-last -mr-3 ml-auto flex items-center gap-1">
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
                  : "text-brass hover:text-gold after:scale-x-0",
              )}
            >
              {review.name}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
