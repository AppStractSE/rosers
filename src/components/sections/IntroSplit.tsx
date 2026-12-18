import Reveal from "@/components/Reveal";
import { Eyebrow, Heading, Prose } from "@/components/ui/Typography";
import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: string;
  text: string;
  children?: ReactNode;
  id?: string;
}

/** Title on the left, sticky on large screens; body copy on the right. */
export default function IntroSplit({ eyebrow, title, text, children, id }: Props) {
  return (
    <section id={id} className="container-luxe py-32 md:py-52">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading className="mt-6">{title}</Heading>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
          <Prose text={text} className="first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:font-extralight first-letter:text-gold" />
          {children && <div className="mt-12">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
