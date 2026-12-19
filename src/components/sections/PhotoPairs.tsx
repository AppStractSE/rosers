import Reveal from "@/components/Reveal";
import { Heading, Prose } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import Image from "next/image";

export interface PhotoPairItem {
  title: string;
  subtitle?: string;
  text: string;
  image: string;
}

/** Photos side by side, two or three across, each with its copy underneath. */
export default function PhotoPairs({
  items,
  columns = 2,
  sepia = false,
}: {
  items: PhotoPairItem[];
  columns?: 2 | 3;
  /** Rest the photos in sepia, in colour on hover, like the card photos. */
  sepia?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid gap-16 md:gap-x-12 md:gap-y-24",
        columns === 3
          ? "md:grid-cols-3 lg:gap-x-14"
          : "md:grid-cols-2 lg:gap-x-20",
      )}
    >
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % columns) * 120}>
          <article className={cn(sepia && "group")}>
            <div
              className={cn(
                "bg-ink-800 relative overflow-hidden",
                sepia && "photo-sepia",
                columns === 3 ? "aspect-4/5" : "aspect-4/3",
              )}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes={
                  columns === 3
                    ? "(min-width: 768px) 30vw, 100vw"
                    : "(min-width: 768px) 45vw, 100vw"
                }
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
