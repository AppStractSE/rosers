import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-4", className)}>
      <span aria-hidden className="h-px w-8 bg-brass/60" />
      {children}
    </p>
  );
}

export function Heading({
  as: Tag = "h2",
  children,
  className,
  size = "lg",
}: {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
  size?: "md" | "lg" | "xl";
}) {
  const sizes = {
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-5xl xl:text-6xl",
    xl: "text-5xl sm:text-6xl md:text-7xl xl:text-8xl",
  };
  return (
    <Tag
      className={cn(
        "font-serif leading-[1.05] font-extralight tracking-[-0.01em] text-gold",
        sizes[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Renders text with blank-line separated paragraphs. */
export function Prose({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-5 font-serif text-lg leading-relaxed text-ivory/75 md:text-xl",
        className,
      )}
    >
      {text.split(/\n\n+/).map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  );
}
