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
 * The page's opening statement. With a photo it is the home intro's band:
 * the photo to the edge on the left, the text beside it on the lighter ground.
 * It keeps the air the home page leaves below its hero. Like the history, it
 * splits from 640px, so the 900px archive photos never
 * run across a whole tablet.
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
      <section
        id={id}
        className="bg-ink-800 mt-20 grid sm:min-h-[min(80vw,34rem)] sm:grid-cols-2 md:mt-32 lg:min-h-[max(36rem,min(50vw,46rem))]"
      >
        <div className="relative aspect-4/3 overflow-hidden sm:aspect-auto">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-[max(1.25rem,5vw)] py-16 sm:px-12 lg:px-20 xl:px-28">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading className="mt-6">{title}</Heading>
          <Prose text={text} className="mt-6 md:mt-9" />
          {children && <div className="mt-6 md:mt-10">{children}</div>}
        </Reveal>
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
