import Reveal from "@/components/Reveal";
import { Heading, Prose } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  text: string;
  image: string;
  reverse?: boolean;
  id?: string;
  children?: ReactNode;
}

/** Alternating photo and copy on wide screens. */
export default function FeatureRow({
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
      className="grid scroll-mt-28 items-center gap-7 md:grid-cols-12 md:gap-12 lg:gap-20"
    >
      <Reveal
        className={cn("md:col-span-6", reverse && "md:order-2 md:col-start-7")}
      >
        <div className="bg-ink-800 relative aspect-5/4 overflow-hidden md:aspect-square">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Reveal>
      <Reveal
        delay={120}
        className={cn(
          "md:col-span-6 md:self-center md:py-10 lg:col-span-5",
          reverse ? "md:order-1 lg:col-start-1" : "lg:col-start-8",
        )}
      >
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Heading as="h3" size="md" className="mt-4">
          {title}
        </Heading>
        <Prose text={text} className="mt-5 md:mt-7" />
        {children && <div className="mt-10">{children}</div>}
      </Reveal>
    </article>
  );
}
