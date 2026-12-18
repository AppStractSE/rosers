"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

interface Review {
  quote: string;
  name: string;
  role: string;
  image: string;
}

export default function Testimonials() {
  const t = useTranslations();
  const reviews = t.raw("Reviews") as Review[];
  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  return (
    <section
      aria-label={t("Home.testimonials.title")}
      className="photo-pair bg-ink-950 relative"
    >
      <div ref={emblaRef} aria-live="polite" className="overflow-hidden">
        <div className="flex touch-pan-y">
          {reviews.map((review, i) => (
            <figure
              key={review.name}
              aria-hidden={i !== selected}
              className="grid min-w-0 flex-[0_0_100%] grid-rows-[auto_1fr] md:min-h-[clamp(34rem,45vw,684px)] md:grid-cols-2 md:grid-rows-1"
            >
              <div className="relative aspect-[5/4] w-full max-h-[684px] self-center md:aspect-auto md:h-full">
                <Image
                  src={review.image}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover object-[center_62%]"
                />
              </div>
              <figcaption className="flex flex-col justify-center px-[7vw] pt-12 pb-28 md:px-[min(6vw,6.75rem)] md:pt-14 md:pb-32">
                <blockquote className="text-gold font-serif text-[clamp(1.625rem,2.85vw,2.875rem)] leading-[1.13] font-extralight tracking-[-0.012em] text-pretty">
                  <span
                    aria-hidden
                    className="text-brass block h-[0.55em] text-[2.6em] leading-none"
                  >
                    “
                  </span>
                  {review.quote}”
                </blockquote>
                <span className="text-gold mt-8 font-sans text-[0.7rem] tracking-[0.22em] uppercase md:mt-12">
                  {review.name}
                </span>
                <span className="text-ivory mt-2 text-lg leading-tight font-light">
                  {review.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="text-gold absolute inset-x-[7vw] bottom-9 flex items-center gap-6 md:right-[6%] md:bottom-[7%] md:left-[56%]">
        <button
          type="button"
          onClick={() => embla?.scrollPrev()}
          aria-label={t("Common.prev")}
          className="hover:text-brass -ml-2 grid size-12 place-items-center transition-colors"
        >
          <ArrowLeft strokeWidth={1} size={30} />
        </button>
        <div aria-hidden className="bg-brass/30 h-px flex-1">
          <div
            className="bg-gold h-px transition-transform duration-500"
            style={{
              width: 100 / reviews.length + "%",
              transform: "translateX(" + selected * 100 + "%)",
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => embla?.scrollNext()}
          aria-label={t("Common.next")}
          className="hover:text-brass -mr-2 grid size-12 place-items-center transition-colors"
        >
          <ArrowRight strokeWidth={1} size={30} />
        </button>
      </div>
    </section>
  );
}
