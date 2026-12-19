import { cn } from "@/lib/cn";
import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  before?: ReactNode;
  action?: ReactNode;
  /** Keep a photo too small for the full width at a width where it is crisp. */
  contained?: boolean;
  className?: string;
}

/** Small title above a clean, full-width photo. No text on the image. */
export default function PageHero({
  eyebrow,
  title,
  image,
  imageAlt = "",
  imagePosition = "center",
  before,
  action,
  contained = false,
  className,
}: Props) {
  return (
    <section className={cn(className)}>
      <div
        className={cn(
          "pt-28 pb-9 md:pt-40 md:pb-14",
          action
            ? "flex flex-wrap items-end justify-between gap-x-8 gap-y-3 px-[max(1.25rem,5vw)]"
            : "container-luxe text-center",
        )}
      >
        {before}
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1
          className={cn(
            "text-gold font-serif leading-[1.03] font-extralight tracking-[-0.016em]",
            action
              ? "text-5xl md:text-7xl"
              : "mx-auto max-w-[18em] text-5xl md:text-7xl",
          )}
        >
          {title}
        </h1>
        {action && <div className="md:pb-2">{action}</div>}
      </div>
      {contained ? (
        <div className="container-luxe">
          <div className="relative mx-auto aspect-4/3 max-w-3xl">
            <Image
              src={image}
              alt={imageAlt}
              fill
              preload
              sizes="(min-width: 768px) 48rem, 100vw"
              style={{ objectPosition: imagePosition }}
              className="object-cover"
            />
          </div>
        </div>
      ) : (
        <div className="relative h-[min(93vw,58svh)] w-full md:h-[min(49vw,76svh)]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="100vw"
            style={{ objectPosition: imagePosition }}
            className="object-cover"
          />
        </div>
      )}
    </section>
  );
}
