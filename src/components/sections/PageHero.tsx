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
  contained = false,
  className,
}: Props) {
  return (
    <section className={cn(className)}>
      <div className="container-luxe pt-28 pb-9 text-center md:pt-40 md:pb-16">
        {before}
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="mx-auto max-w-3xl font-serif text-5xl leading-[1.04] font-extralight text-gold md:text-7xl">
          {title}
        </h1>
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
        <div className="relative h-[min(100vw,58svh)] w-full md:h-[80svh]">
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
