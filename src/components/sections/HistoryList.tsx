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
  // Only the photos of the years shown so far, and the next one, are
  // fetched; the rest wait until a reader asks for them.
  const [seen, setSeen] = useState(() => new Set([0]));
  const show = (i: number) => {
    setIndex(i);
    setSeen((s) => new Set(s).add(i));
  };

  return (
    <section
      id={id}
      className="bg-ink-850 grid sm:min-h-[min(80vw,34rem)] sm:grid-cols-2 lg:min-h-[max(36rem,min(50vw,46rem))]"
    >
      {/* The archive photos are small: from 640px they take half the
          width beside the text, so they are never blown up across a tablet. */}
      <div className="relative aspect-4/3 overflow-hidden sm:aspect-auto">
        {items.map((it, i) =>
          it.image && (seen.has(i) || i === index + 1) ? (
            <Image
              key={it.year + i}
              src={it.image}
              alt={i === index ? it.title : ""}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className={cn(
                "ease-luxe object-cover object-[50%_20%] transition-opacity duration-700",
                i === index ? "opacity-100" : "opacity-0",
              )}
            />
          ) : null,
        )}
      </div>

      {/* Below lg the years run as a row of tabs above the chapter; on wide
          screens the chapter sits centred above the years at its foot. */}
      <div className="flex flex-col gap-7 px-[max(1.25rem,5vw)] py-12 sm:justify-center sm:px-10 sm:py-12 md:px-12 lg:justify-start lg:gap-0 lg:px-20 lg:pt-16 lg:pb-8 xl:px-28">
        {/* Every chapter shares one grid cell, so the block keeps the height
            of the longest one and the years never move when a year is picked. */}
        <div
          id="history-chapter"
          aria-live="polite"
          className="grid lg:my-auto"
        >
          {items.map((it, i) => (
            <div
              key={it.year + i}
              aria-hidden={i !== index}
              className={cn(
                "ease-luxe col-start-1 row-start-1 self-start transition-opacity duration-700",
                i === index ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <h3 className="text-gold font-serif text-2xl font-light md:text-3xl">
                {it.title}
              </h3>
              <p className="text-ivory mt-3 font-serif text-lg leading-normal md:text-xl">
                {it.text}
              </p>
            </div>
          ))}
        </div>

        <ul className="order-first flex flex-wrap gap-x-5 gap-y-1 lg:order-none lg:flex-col lg:items-start lg:gap-0">
          {items.map((it, i) => (
            <li key={it.year + i}>
              <button
                type="button"
                aria-pressed={i === index}
                aria-controls="history-chapter"
                onClick={() => show(i)}
                className={cn(
                  "hover-line py-1.5 font-sans text-xs leading-tight tracking-[0.08em] tabular-nums transition-colors",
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
