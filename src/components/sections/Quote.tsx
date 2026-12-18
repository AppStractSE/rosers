import { cn } from "@/lib/cn";

export interface Review {
  quote: string;
  name: string;
  role: string;
}

export default function Quote({
  review,
  size = "lg",
  className,
}: {
  review: Review;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <figure className={className}>
      <span aria-hidden className="block font-serif text-6xl leading-none text-fuchsia">
        “
      </span>
      <blockquote
        className={cn(
          "font-serif leading-[1.4] italic",
          size === "lg" ? "text-[1.625rem] md:text-[2.125rem]" : "text-[1.375rem] md:text-[1.5rem]",
        )}
      >
        {review.quote}
      </blockquote>
      <figcaption className="mt-7">
        <span className="label block">{review.name}</span>
        <span className="mt-1 block font-serif text-lg text-ink-soft italic">{review.role}</span>
      </figcaption>
    </figure>
  );
}
