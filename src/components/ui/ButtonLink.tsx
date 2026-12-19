import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Href = ComponentProps<typeof Link>["href"];

interface Props {
  href: Href;
  children: ReactNode;
  className?: string;
}

/** Text link over a faint rule (an invisible strip above lifts the target to 44px); on hover a gold line draws in from the left. The site's only button style. */
export const linkClass =
  "relative inline-block border-b border-gold/80 pt-3 pb-2 before:absolute before:inset-x-0 before:-top-2 before:bottom-0 font-sans text-xs font-normal tracking-[0.2em] text-gold uppercase after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-luxe hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100";

export function ButtonLink({ href, children, className }: Props) {
  return (
    <Link href={href} className={cn(linkClass, className)}>
      {children}
    </Link>
  );
}

export const ArrowLink = ButtonLink;
