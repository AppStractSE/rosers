import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Href = ComponentProps<typeof Link>["href"];

const variants = {
  dark: "bg-ink text-paper hover:bg-gold-deep",
  light: "bg-paper text-ink hover:bg-gold hover:text-paper",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
};

export function ButtonLink({
  href,
  children,
  variant = "dark",
  className,
}: {
  href: Href;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center px-8 py-4 font-sans text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
