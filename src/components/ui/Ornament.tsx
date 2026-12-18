import Reveal from "@/components/Reveal";
import { cn } from "@/lib/cn";
import Image from "next/image";

/**
 * The Rosers emblem as the monogram at the head of a section, as on a banquet
 * menu. It comes into focus as it scrolls into view, then a glint of light
 * crosses the gold, as on gold leaf; hovering replays it.
 */
export function Emblem({ className }: { className?: string }) {
  return (
    <Reveal className={cn("w-fit", className)}>
      <div
        aria-hidden
        className="group relative size-16 transition-[filter,opacity,scale] duration-[1600ms] ease-luxe in-data-[reveal=hidden]:scale-90 in-data-[reveal=hidden]:opacity-0 in-data-[reveal=hidden]:blur-md md:size-20"
      >
        <Image
          src="/rosers_logo.svg"
          alt=""
          width={80}
          height={80}
          className="size-full"
        />
        {/* Paused until scrolled to, so the glint is seen. */}
        <span className="emblem-glint emblem-glint--reveal absolute inset-0 in-data-[reveal=hidden]:[animation-play-state:paused]" />
        <span className="emblem-glint emblem-glint--hover absolute inset-0" />
      </div>
    </Reveal>
  );
}
