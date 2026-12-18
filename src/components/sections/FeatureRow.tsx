import Reveal from "@/components/Reveal";
import { Heading, Prose } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  index?: number;
  eyebrow?: string;
  title: string;
  text: string;
  image: string;
  reverse?: boolean;
  id?: string;
  children?: ReactNode;
}

/** Editorial image + text row; the image is sticky on large screens so long stories read well. */
export default function FeatureRow({
  index,
  eyebrow,
  title,
  text,
  image,
  reverse,
  id,
  children,
}: Props) {
  return (
    <article
      id={id}
      className="grid scroll-mt-28 items-start gap-10 md:grid-cols-12 md:gap-12 lg:gap-20"
    >
      <Reveal
        className={cn(
          "md:sticky md:top-28 md:col-span-6",
          reverse && "md:order-2 md:col-start-7",
        )}
      >
        <div className="group relative aspect-4/5 overflow-hidden bg-ink-800">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-3 border border-ivory/10" />
        </div>
      </Reveal>
      <Reveal
        delay={120}
        className={cn(
          "md:col-span-6 md:self-center md:py-10 lg:col-span-5",
          reverse ? "md:order-1 lg:col-start-1" : "lg:col-start-8",
        )}
      >
        <div className="flex items-center gap-4">
          {index !== undefined && (
            <span className="font-serif text-2xl font-extralight text-brass">
              {String(index).padStart(2, "0")}
            </span>
          )}
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        </div>
        <Heading as="h3" size="md" className="mt-5">
          {title}
        </Heading>
        <div aria-hidden className="my-8 h-px w-16 bg-brass/50" />
        <Prose text={text} className="text-lg md:text-xl" />
        {children && <div className="mt-10">{children}</div>}
      </Reveal>
    </article>
  );
}
