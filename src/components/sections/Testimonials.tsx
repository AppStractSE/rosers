"use client";

import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/Typography";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

interface Review {
  quote: string;
  name: string;
  role: string;
}

/** `flush`: no own vertical padding; surrounding dividers set the rhythm. */
export default function Testimonials({ flush = false }: { flush?: boolean }) {
  const t = useTranslations();
  const reviews = t.raw("Reviews") as Review[];
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 9000, stopOnInteraction: true, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("Home.testimonials.title")}
      className={cn(!flush && "py-32 md:py-52")}
    >
      <div className="container-luxe">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>{t("Home.testimonials.eyebrow")}</Eyebrow>
            <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.05] font-extralight text-gold md:text-5xl">
              {t("Home.testimonials.title")}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <span className="font-sans text-xs tracking-[0.2em] text-ivory/60 tabular-nums">
              <span className="text-gold">{pad(selected + 1)}</span> / {pad(reviews.length)}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => embla?.scrollPrev()}
                aria-label={t("Common.prev")}
                className="grid size-12 place-items-center text-ivory/90 transition-colors hover:text-gold"
              >
                <ArrowLeft className="size-4" strokeWidth={1.25} />
              </button>
              <button
                type="button"
                onClick={() => embla?.scrollNext()}
                aria-label={t("Common.next")}
                className="grid size-12 place-items-center text-ivory/90 transition-colors hover:text-gold"
              >
                <ArrowRight className="size-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div ref={emblaRef} className="mt-16 overflow-hidden md:mt-20">
        <div className="flex touch-pan-y">
          {reviews.map((review, i) => (
            <figure
              key={review.name}
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${reviews.length}`}
              className="min-w-0 shrink-0 grow-0 basis-[88%] px-3 transition-opacity duration-700 md:basis-[70%] md:px-6 lg:basis-[58%]"
              style={{ opacity: i === selected ? 1 : 0.25 }}
            >
              <span
                aria-hidden
                className="block font-serif text-8xl leading-none font-extralight text-brass/60"
              >
                “
              </span>
              <blockquote className="-mt-6 font-serif text-2xl leading-snug font-light text-gold md:text-3xl xl:text-4xl">
                {review.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span>
                  <span className="block font-sans text-sm tracking-[0.18em] text-gold uppercase">
                    {review.name}
                  </span>
                  <span className="mt-1 block font-serif text-base text-ivory/60">
                    {review.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
