import Reveal from "@/components/Reveal";
import { SwellRule } from "@/components/ui/MenuCard";
import { cn } from "@/lib/cn";
import Image from "next/image";

/**
 * Section divider: the Rosers emblem on its own, centred, like the vignette
 * between chapters in a book. It comes into focus as it scrolls into view,
 * then a glint of light crosses the gold, as on gold leaf; hovering replays it.
 * It sets the spacing between sections; the sections around it carry no
 * vertical padding of their own.
 */
export default function Ornament({ className }: { className?: string }) {
  return (
    <Reveal className={cn("flex flex-col items-center py-20 md:py-28", className)}>
      <div
        aria-hidden
        className="group relative size-20 transition-[filter,opacity,scale] duration-[1600ms] ease-luxe in-data-[reveal=hidden]:scale-90 in-data-[reveal=hidden]:opacity-0 in-data-[reveal=hidden]:blur-md md:size-24"
      >
        <Image
          src="/rosers_logo.svg"
          alt=""
          width={96}
          height={96}
          className="size-full"
        />
        {/* Paused until the divider is scrolled to, so the glint is seen. */}
        <span className="emblem-glint emblem-glint--reveal absolute inset-0 in-data-[reveal=hidden]:[animation-play-state:paused]" />
        <span className="emblem-glint emblem-glint--hover absolute inset-0" />
      </div>
      <SwellRule className="mt-6 w-28 transition-[opacity,scale] delay-500 duration-[1600ms] ease-luxe in-data-[reveal=hidden]:scale-x-0 in-data-[reveal=hidden]:opacity-0 md:w-36" />
    </Reveal>
  );
}
