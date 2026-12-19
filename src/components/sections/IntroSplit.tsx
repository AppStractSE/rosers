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

/**
 * The page's opening statement. With a photo it mirrors the home intro:
 * copy and photo side by side on the lighter ground.
 */
export default function IntroSplit({
  eyebrow,
  title,
  text,
  children,
  id,
  image,
}: Props) {
  if (image) {
    return (
      <section id={id} className="bg-ink-800 py-20 md:py-32">
        <div className="container-luxe grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{eyebrow}</Eyebrow>
            <Heading className="mt-6">{title}</Heading>
            <Prose text={text} className="mt-6 md:mt-9" />
            {children && <div className="mt-10">{children}</div>}
          </Reveal>
          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
            {/* Several of these photos are 900px wide, so they never run
                wider than half the page. */}
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="container-luxe py-20 md:py-32">
      <div className="grid gap-7 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading className="mt-6">{title}</Heading>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
          <Prose text={text} />
          {children && <div className="mt-12">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
