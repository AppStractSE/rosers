import Reveal from "@/components/Reveal";
import { Eyebrow, Heading, Prose } from "@/components/ui/Typography";
import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: string;
  text: string;
  children?: ReactNode;
  id?: string;
  image?: { src: string; alt: string };
}

/** Title on the left, sticky on large screens; body copy on the right. */
export default function IntroSplit({
  eyebrow,
  title,
  text,
  children,
  id,
  image,
}: Props) {
  return (
    <section id={id} className="container-luxe py-16 md:py-32">
      <div className="grid gap-7 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading className="mt-6">{title}</Heading>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
          <Prose text={text} />
          {children && <div className="mt-12">{children}</div>}
          {image && (
            <div className="bg-ink-800 relative mt-12 aspect-4/3 overflow-hidden md:mt-16">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
