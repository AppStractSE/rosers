import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Href = ComponentProps<typeof Link>["href"];

interface Props {
  href: Href;
  children: ReactNode;
  className?: string;
}

/** Text link over a faint rule; on hover a gold line draws in from the left. The site's only button style. */
export const linkClass =
  "relative inline-block border-b border-gold/70 pb-2 font-sans text-[0.6875rem] font-normal tracking-[0.2em] text-gold uppercase after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-700 after:ease-luxe hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100";

export function ButtonLink({ href, children, className }: Props) {
  return (
    <Link href={href} className={cn(linkClass, className)}>
      {children}
    </Link>
  );
}

export const ArrowLink = ButtonLink;
