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
 * The years as a short list, each one a button; the chosen year shows its
 * photo and its chapter beside the list. The same pattern as the names over
 * the testimonials.
 */
export default function HistoryList({ items }: { items: HistoryItem[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
      <ul className="flex flex-col items-start gap-y-2 md:col-span-3 md:gap-y-3">
        {items.map((it, i) => (
          <li key={it.year + i}>
            <button
              type="button"
              aria-pressed={i === index}
              aria-controls="history-chapter"
              onClick={() => setIndex(i)}
              className={cn(
                "hover-line py-1 font-serif text-[clamp(1.75rem,3vw,3rem)] leading-tight font-extralight transition-colors",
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

      <div
        id="history-chapter"
        aria-live="polite"
        className="grid gap-6 md:col-span-9 md:grid-cols-9 md:items-center md:gap-10 lg:gap-16"
      >
        {items.some((it) => it.image) && (
          <div className="relative aspect-4/3 overflow-hidden md:col-span-5">
            {items.map((it, i) =>
              it.image ? (
                <Image
                  key={it.year + i}
                  src={it.image}
                  alt={i === index ? it.title : ""}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className={cn(
                    "ease-luxe object-cover transition-opacity duration-700",
                    i === index ? "opacity-100" : "opacity-0",
                  )}
                />
              ) : null,
            )}
          </div>
        )}
        <div key={index} className="animate-fade-up md:col-span-4">
          <h3 className="text-gold font-serif text-2xl font-light md:text-3xl">
            {item.title}
          </h3>
          <p className="text-ivory mt-3 font-serif text-lg leading-normal md:text-xl">
            {item.text}
          </p>
        </div>
      </div>
    </div>
  );
}
