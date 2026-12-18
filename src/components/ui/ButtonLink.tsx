import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Href = ComponentProps<typeof Link>["href"];

const variants = {
  solid:
    "bg-gold text-ink-900 hover:bg-ivory border border-gold hover:border-ivory",
  outline:
    "border border-ivory/30 text-ivory hover:border-gold hover:text-gold backdrop-blur-sm",
};

interface Props {
  href: Href;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className,
}: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-3 px-7 py-4 font-sans text-xs tracking-[0.24em] uppercase transition-colors duration-500 ease-luxe",
        variants[variant],
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
        strokeWidth={1.25}
      />
    </Link>
  );
}

/** Understated text link with an animated underline and arrow. */
export function ArrowLink({
  href,
  children,
  className,
}: Omit<Props, "variant">) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 font-sans text-xs tracking-[0.24em] text-gold uppercase",
        className,
      )}
    >
      <span className="relative pb-1">
        {children}
        <span className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold/40 transition-transform duration-700 ease-luxe group-hover:scale-x-0" />
        <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-gold transition-transform delay-150 duration-700 ease-luxe group-hover:origin-left group-hover:scale-x-100" />
      </span>
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
        strokeWidth={1.25}
      />
    </Link>
  );
}
