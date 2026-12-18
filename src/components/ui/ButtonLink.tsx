import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Href = ComponentProps<typeof Link>["href"];

interface Props {
  href: Href;
  children: ReactNode;
  className?: string;
}

/** Clean text link with a thin rule underneath: the site's only button style. */
export const linkClass =
  "inline-block border-b border-gold/50 pb-2 font-sans text-xs tracking-[0.24em] text-gold uppercase transition-colors duration-500 ease-luxe hover:border-brass hover:text-brass";

export function ButtonLink({ href, children, className }: Props) {
  return (
    <Link href={href} className={cn(linkClass, className)}>
      {children}
    </Link>
  );
}

export const ArrowLink = ButtonLink;
