import Reveal from "@/components/Reveal";
import { cn } from "@/lib/cn";
import Image from "next/image";

/**
 * Section divider, read like a page in a bound book: a fine gold thread falls
 * from the section above, passes through the Rosers emblem and fades into the
 * next. It sets the spacing between sections on its own; sections around it
 * carry no vertical padding of their own.
 */
export default function Ornament({ className }: { className?: string }) {
  return (
    <Reveal
      className={cn(
        "group flex flex-col items-center py-10 md:py-14",
        className,
      )}
    >
      <span
        aria-hidden
        className="h-12 w-px origin-top bg-linear-to-b from-transparent to-gold/80 transition-transform duration-[1400ms] ease-luxe group-data-[reveal=hidden]:scale-y-0 md:h-16"
      />
      <Image
        src="/rosers_logo.svg"
        alt=""
        width={44}
        height={44}
        className="my-4 size-10 transition-opacity delay-500 duration-1000 group-data-[reveal=hidden]:opacity-0 md:size-11"
      />
      <span
        aria-hidden
        className="h-12 w-px origin-top bg-linear-to-b from-gold/80 to-transparent transition-transform delay-700 duration-[1400ms] ease-luxe group-data-[reveal=hidden]:scale-y-0 md:h-16"
      />
    </Reveal>
  );
}
