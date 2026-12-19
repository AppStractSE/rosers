import Reveal from "@/components/Reveal";
import { Prose } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import Image from "next/image";

export interface PhotoPairItem {
  title: string;
  subtitle?: string;
  text: string;
  image: string;
}

/**
 * Photos edge to edge with a hairline gap, copy underneath on the page's
 * left edge: the same grid as the services and the events on the home page.
 */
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
        "grid gap-y-12 md:gap-x-1 md:gap-y-20",
        columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2",
      )}
    >
      {items.map((item, i) => (
        <Reveal
          key={item.title}
          delay={(i % columns) * 120}
          className={cn("min-w-0", sepia && "group")}
        >
          <article>
            <div
              className={cn(
                "bg-ink-800 relative overflow-hidden",
                columns === 3 ? "aspect-4/5" : "aspect-4/3",
                sepia && "photo-sepia",
              )}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes={
                  columns === 3
                    ? "(min-width: 768px) 33vw, 100vw"
                    : "(min-width: 768px) 50vw, 100vw"
                }
                className="object-cover"
              />
            </div>
            <div className="px-[max(1.25rem,5vw)] pt-5 md:pt-8">
              {item.subtitle && <p className="eyebrow">{item.subtitle}</p>}
              <h3 className="text-gold mt-2 font-serif text-[clamp(1.65rem,2.4vw,2.75rem)] leading-[1.08] font-light">
                {item.title}
              </h3>
              <Prose text={item.text} className="mt-4 max-w-[30em]" />
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
