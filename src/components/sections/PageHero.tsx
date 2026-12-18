import { cn } from "@/lib/cn";
import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: string;
  image: string;
  archive?: boolean;
  imageAlt?: string;
  imagePosition?: string;
  before?: ReactNode;
  className?: string;
}

/** Small title above a clean, full-width photo. No text on the image. */
export default function PageHero({
  eyebrow,
  title,
  image,
  archive = false,
  imageAlt = "",
  imagePosition = "center",
  before,
  className,
}: Props) {
  return (
    <section className={cn(className)}>
      <div className="container-luxe pt-32 pb-12 text-center md:pt-40 md:pb-16">
        {before}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-[1.04] font-extralight text-gold md:text-7xl">
          {title}
        </h1>
      </div>
      <div className={archive ? "archive-photo" : "relative mx-auto h-[min(74vw,68svh,690px)] max-w-[1705px]"}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          unoptimized={image.endsWith(".webp")} sizes={archive ? "(min-width: 900px) 900px, 100vw" : "100vw"}
          style={{ objectPosition: imagePosition }}
          className="object-cover"
        />
      </div>
    </section>
  );
}
