import { cn } from "@/lib/cn";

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
        "space-y-5 font-serif text-[1.25rem] leading-[1.6] text-ink-soft md:text-[1.375rem]",
        className,
      )}
    >
      {text.split(/\n\n+/).map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  );
}

/** Centered page opening: Futura title with a Garamond italic line under it. */
export function PageIntro({
  label,
  title,
  lead,
  className,
}: {
  label?: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <header className={cn("wrap pt-20 pb-16 text-center md:pt-28 md:pb-20", className)}>
      {label && <p className="label mb-6 text-gold">{label}</p>}
      <h1 className="headline mx-auto max-w-4xl text-[2.25rem] leading-[1.1] sm:text-5xl md:text-6xl">
        {title}
      </h1>
      {lead && (
        <p className="mx-auto mt-7 max-w-2xl font-serif text-[1.375rem] leading-snug text-ink-soft italic md:text-[1.625rem]">
          {lead}
        </p>
      )}
    </header>
  );
}
