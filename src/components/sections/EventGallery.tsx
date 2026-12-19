import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export interface EventItem {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
}

export default function EventGallery({
  items,
  panorama,
}: {
  items: EventItem[];
  panorama?: string;
}) {
  return (
    <div className="grid gap-y-12 md:grid-cols-[3fr_2fr] md:gap-x-1 md:gap-y-20">
      {items.map((event) => {
        const wide = event.slug === panorama;
        return (
          <Link
            key={event.slug}
            href={{ pathname: "/events/[slug]", params: { slug: event.slug } }}
            className={cn(
              "group block min-w-0 focus-visible:-outline-offset-4",
              wide && "md:col-span-2",
            )}
          >
            <div
              className={cn(
                "relative aspect-4/3 md:aspect-auto",
                wide ? "md:h-[min(50vw,78svh)]" : "md:h-[min(40vw,66svh)]",
              )}
            >
              <Image
                src={event.image}
                alt=""
                fill
                sizes={wide ? "100vw" : "(min-width: 768px) 60vw, 100vw"}
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-[max(1.25rem,5vw)] pt-5 md:pt-8">
              <div>
                <p className="eyebrow">{event.subtitle}</p>
                <h3 className="text-gold group-hover:text-brass mt-2 font-serif text-[clamp(1.65rem,2.4vw,2.75rem)] leading-[1.08] font-light transition-colors">
                  {event.title}
                </h3>
              </div>
              <ArrowUpRight
                aria-hidden
                strokeWidth={1}
                className="text-gold ease-luxe size-6 shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
