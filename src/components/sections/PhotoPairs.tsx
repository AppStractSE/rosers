import Reveal from "@/components/Reveal";
import { Heading, Prose } from "@/components/ui/Typography";
import Image from "next/image";

export interface PhotoPairItem {
  title: string;
  subtitle?: string;
  text: string;
  image: string;
}

/** Photos two by two, each with its copy underneath. */
export default function PhotoPairs({ items }: { items: PhotoPairItem[] }) {
  return (
    <div className="grid gap-16 md:grid-cols-2 md:gap-x-12 md:gap-y-24 lg:gap-x-20">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 2) * 120}>
          <article>
            <div className="bg-ink-800 relative aspect-4/3 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            {item.subtitle && (
              <p className="eyebrow mt-8 md:mt-10">{item.subtitle}</p>
            )}
            <Heading
              as="h3"
              size="md"
              className={item.subtitle ? "mt-4" : "mt-8 md:mt-10"}
            >
              {item.title}
            </Heading>
            <Prose text={item.text} className="mt-5 max-w-[34em]" />
          </article>
        </Reveal>
      ))}
    </div>
  );
}
