import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

/**
 * The swelling rule printed between courses on a banquet menu: a hairline at
 * the ends, swelling to its full weight in the middle.
 */
export function SwellRule({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 6"
      preserveAspectRatio="none"
      className={cn("h-1.5 w-40 text-gold md:w-52", className)}
    >
      <path d="M0 3 Q100 -0.5 200 3 Q100 6.5 0 3Z" fill="currentColor" />
    </svg>
  );
}

/**
 * One rule of the frame: four straight edges and four concave (scooped)
 * corners. Every corner arc is centred on the card's own corner, so the outer
 * and inner rules of the double frame stay concentric.
 */
function Rule({ inset, radius }: { inset: number; radius: number }) {
  // Where the edge at `inset` meets the corner arc.
  const reach = Math.sqrt(radius * radius - inset * inset);
  const size = radius + 1;
  const arc = `M${reach} ${inset} A${radius} ${radius} 0 0 1 ${inset} ${reach}`;
  const line = "absolute bg-gold/45";

  return (
    <>
      <span className={cn(line, "h-px")} style={{ top: inset, left: reach, right: reach }} />
      <span className={cn(line, "h-px")} style={{ bottom: inset, left: reach, right: reach }} />
      <span className={cn(line, "w-px")} style={{ left: inset, top: reach, bottom: reach }} />
      <span className={cn(line, "w-px")} style={{ right: inset, top: reach, bottom: reach }} />
      {[
        "top-0 left-0",
        "top-0 right-0 -scale-x-100",
        "bottom-0 left-0 -scale-y-100",
        "right-0 bottom-0 -scale-100",
      ].map((pos) => (
        <svg
          key={pos}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className={cn("absolute overflow-visible text-gold/45", pos)}
        >
          <path d={arc} fill="none" stroke="currentColor" strokeWidth={1} />
        </svg>
      ))}
    </>
  );
}

/**
 * A printed banquet menu: a double gold rule with scooped corners around
 * centred content.
 */
export default function MenuCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative px-8 py-16 sm:px-16 md:px-24 md:py-24", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Rule inset={0} radius={26} />
        <Rule inset={7} radius={33} />
      </div>
      {children}
    </div>
  );
}
