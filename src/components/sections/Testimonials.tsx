import Reveal from "@/components/Reveal";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface Review {
  quote: string;
  name: string;
  role: string;
}

// Each card lies at its own slight angle, as if laid out on a table.
const TILT = ["-rotate-[0.9deg]", "rotate-[0.6deg]", "rotate-[0.5deg]", "-rotate-[0.7deg]"];

/**
 * The quotes as premium business cards: heavy black stock with a gilded edge,
 * the guest's name in gold foil and the Rosers emblem in the corner.
 */
export default function Testimonials() {
  const t = useTranslations();
  const reviews = t.raw("Reviews") as Review[];

  return (
    <section
      aria-label={t("Home.testimonials.title")}
      className="container-luxe flex flex-col items-center"
    >
      <p className="eyebrow">{t("Home.testimonials.eyebrow")}</p>

      <div className="mt-16 grid w-full max-w-6xl gap-10 md:mt-24 md:grid-cols-2 md:gap-x-14 md:gap-y-16">
        {reviews.map((review, i) => (
          <Reveal key={review.name} delay={i * 120}>
            <figure
              className={cn(
                "business-card group ease-luxe relative flex flex-col justify-between gap-10 p-8 transition-[rotate,translate] duration-1000 hover:-translate-y-1 hover:rotate-0 sm:aspect-[85/55] sm:p-10 lg:p-12",
                TILT[i % TILT.length],
              )}
            >
              <blockquote className="text-ivory font-serif text-[1.4rem] leading-[1.25] font-light text-pretty lg:text-[1.75rem]">
                <span className="-ml-[0.4em]">“</span>
                {review.quote}”
              </blockquote>
              <figcaption className="flex items-end justify-between gap-6">
                <div>
                  <span className="gold-foil block font-sans text-[0.7rem] tracking-[0.32em] uppercase lg:text-[0.75rem]">
                    {review.name}
                  </span>
                  <span className="text-ivory mt-2 block font-serif text-base">
                    {review.role}
                  </span>
                </div>
                <Image
                  src="/rosers_logo.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="size-9 shrink-0 opacity-80 lg:size-10"
                />
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
