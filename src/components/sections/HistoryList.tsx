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
 * The chosen year's photo on the left; on the right its chapter, and under
 * it the years as a short list, each one a button.
 */
export default function HistoryList({ items }: { items: HistoryItem[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  return (
    <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10 lg:gap-16">
      {items.some((it) => it.image) && (
        <div className="relative aspect-4/3 overflow-hidden md:col-span-7">
          {items.map((it, i) =>
            it.image ? (
              <Image
                key={it.year + i}
                src={it.image}
                alt={i === index ? it.title : ""}
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className={cn(
                  "ease-luxe object-cover transition-opacity duration-700",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              />
            ) : null,
          )}
        </div>
      )}

      <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
        <div
          key={index}
          id="history-chapter"
          aria-live="polite"
          className="animate-fade-up md:min-h-[9em]"
        >
          <h3 className="text-gold font-serif text-2xl font-light md:text-3xl">
            {item.title}
          </h3>
          <p className="text-ivory mt-3 font-serif text-lg leading-normal md:text-xl">
            {item.text}
          </p>
        </div>

        <ul className="mt-8 flex flex-col items-start gap-y-1 md:mt-10">
          {items.map((it, i) => (
            <li key={it.year + i}>
              <button
                type="button"
                aria-pressed={i === index}
                aria-controls="history-chapter"
                onClick={() => setIndex(i)}
                className={cn(
                  "hover-line py-1 font-serif text-2xl leading-tight font-extralight transition-colors",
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
    </div>
  );
}
