"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { useState } from "react";

export interface HistoryItem {
  year: string;
  title: string;
  text: string;
  image?: string;
}

/**
 * The history as a two-part band like the home intro: the chosen year's
 * photo fills the left half, the chapter and the list of years the right.
 */
export default function HistoryList({
  id,
  items,
}: {
  id?: string;
  items: HistoryItem[];
}) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  return (
    <section
      id={id}
      className="bg-ink-850 grid lg:min-h-[max(36rem,min(50vw,46rem))] lg:grid-cols-2"
    >
      {/* The archive photos are 900px wide: half the page, at about 4:3,
          keeps them crisp. */}
      <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto">
        {items.map((it, i) =>
          it.image ? (
            <Image
              key={it.year + i}
              src={it.image}
              alt={i === index ? it.title : ""}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={cn(
                "ease-luxe object-cover transition-opacity duration-700",
                i === index ? "opacity-100" : "opacity-0",
              )}
            />
          ) : null,
        )}
      </div>

      {/* On wide screens the chapter sits in the middle of the panel and the
          years at its foot. */}
      <div className="relative flex flex-col gap-10 px-[max(1.25rem,5vw)] py-16 sm:px-12 lg:justify-center lg:px-20 lg:py-20 xl:px-28">
        <div
          key={index}
          id="history-chapter"
          aria-live="polite"
          className="animate-fade-up"
        >
          <h3 className="text-gold font-serif text-2xl font-light md:text-3xl">
            {item.title}
          </h3>
          <p className="text-ivory mt-3 font-serif text-lg leading-normal md:text-xl">
            {item.text}
          </p>
        </div>

        <ul className="flex flex-col items-start lg:absolute lg:bottom-14 lg:left-20 xl:left-28">
          {items.map((it, i) => (
            <li key={it.year + i}>
              <button
                type="button"
                aria-pressed={i === index}
                aria-controls="history-chapter"
                onClick={() => setIndex(i)}
                className={cn(
                  "hover-line py-1 font-serif text-lg leading-tight font-normal transition-colors md:text-xl",
                  i === index
                    ? "text-gold bg-[length:100%_1px]"
                    : "text-brass hover:text-gold",
                )}
              >
                {it.year}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
