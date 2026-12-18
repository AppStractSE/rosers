import Reveal from "@/components/Reveal";
import { cn } from "@/lib/cn";
import Image from "next/image";

/** One wing of the ornament: a double hairline that ends in a small diamond. */
function Wing({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  return (
    <span
      aria-hidden
      className={cn(
        "flex flex-1 items-center gap-3 transition-transform duration-[1800ms] ease-luxe group-data-[reveal=hidden]:scale-x-0",
        left ? "origin-right" : "origin-left flex-row-reverse",
      )}
    >
      <span className="flex flex-1 flex-col gap-[3px]">
        <span
          className={cn(
            "h-px from-transparent to-gold/55",
            left ? "bg-linear-to-r" : "bg-linear-to-l",
          )}
        />
        <span
          className={cn(
            "h-px from-transparent to-gold/25",
            left ? "ml-[12%] bg-linear-to-r" : "mr-[12%] bg-linear-to-l",
          )}
        />
      </span>
      <span className="size-[5px] shrink-0 rotate-45 border border-gold/70" />
    </span>
  );
}

/**
 * A book-style chapter ornament: double hairlines with diamond terminals either
 * side of the Rosers laurel emblem. The wings draw outward from the emblem the
 * first time the ornament scrolls into view.
 */
export default function Ornament({ className }: { className?: string }) {
  return (
    <Reveal className={cn("group", className)}>
      <div className="mx-auto flex max-w-4xl items-center gap-5 md:gap-7">
        <Wing side="left" />
        <Image
          src="/rosers_logo.svg"
          alt=""
          width={48}
          height={48}
          className="size-10 shrink-0 transition-opacity delay-300 duration-1000 group-data-[reveal=hidden]:opacity-0 md:size-12"
        />
        <Wing side="right" />
      </div>
    </Reveal>
  );
}
