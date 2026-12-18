"use client";

import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Review {
  quote: string;
  name: string;
  role: string;
  image: string;
}

/**
 * Quotes read by scrolling, not by clicking through a carousel. On wide screens
 * the photograph stays pinned on the left and crossfades as each quote passes
 * the middle of the screen; on small screens every quote carries its own photo.
 */
export default function Testimonials() {
  const t = useTranslations();
  const reviews = t.raw("Reviews") as Review[];
  const [active, setActive] = useState(0);
  const quotes = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const el of quotes.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label={t("Home.testimonials.title")}
      className="md:grid md:grid-cols-2"
    >
      <div className="sticky top-0 hidden h-svh md:block">
        {reviews.map((review, i) => (
          <Image
            key={review.name}
            src={review.image}
            alt=""
            fill
            sizes="50vw"
            className={cn(
              "ease-luxe object-cover transition-opacity duration-[1400ms]",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      <div>
        {reviews.map((review, i) => (
          <figure
            key={review.name}
            ref={(el) => {
              quotes.current[i] = el;
            }}
            data-index={i}
            className="md:flex md:min-h-svh md:items-center"
          >
            <div className="relative aspect-[5/4] md:hidden">
              <Image
                src={review.image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <figcaption
              className={cn(
                "ease-luxe px-[7vw] pt-12 pb-24 transition-[opacity,translate] duration-[1400ms] md:px-[6vw] md:py-24",
                i === active
                  ? "md:translate-y-0 md:opacity-100"
                  : "md:translate-y-6 md:opacity-0",
              )}
            >
              <blockquote className="text-gold font-serif text-[clamp(1.75rem,3.05vw,3.5rem)] leading-[1.13] font-extralight tracking-[-0.012em] text-pretty">
                <span
                  aria-hidden
                  className="text-brass block h-[0.55em] text-[2.6em] leading-none"
                >
                  “
                </span>
                {review.quote}”
              </blockquote>
              <span className="text-gold mt-8 block font-sans text-[0.7rem] tracking-[0.22em] uppercase md:mt-12">
                {review.name}
              </span>
              <span className="text-ivory mt-2 block text-lg leading-tight font-light">
                {review.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
