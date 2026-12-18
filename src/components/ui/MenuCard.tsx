import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

// A pointed laurel leaf, base at the origin, tip along +x (the emblem's leaf).
const LEAF = "M0 0 C4 -5 12 -5.4 18 0 C12 5.4 4 5 0 0Z";
const MID = 120;
// The sprig is one arc of a large circle, sagging in the middle like the
// laurel under the R of the emblem.
const R = 200;
const BOTTOM = 40;
const CY = BOTTOM - R;
const SPAN = 30; // degrees either side of the middle

function on(deg: number) {
  const a = (deg * Math.PI) / 180;
  return { x: MID + R * Math.sin(a), y: CY + R * Math.cos(a) };
}

const LEFT = on(-SPAN);
const RIGHT = on(SPAN);
const ARC = `M${LEFT.x.toFixed(2)} ${LEFT.y.toFixed(2)} A${R} ${R} 0 0 0 ${RIGHT.x.toFixed(2)} ${RIGHT.y.toFixed(2)}`;

// Right half: leaves alternate either side of the stem, follow the arc
// outwards and shrink towards the tip. The left half is its mirror image.
const LEAVES = Array.from({ length: 7 }, (_, i) => {
  const deg = 2.6 + i * 3.7;
  const { x, y } = on(deg);
  const side = i % 2 === 0 ? -1 : 1;
  const scale = 1 - (deg / SPAN) * 0.5;
  return `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(-deg).toFixed(2)}) scale(${scale.toFixed(3)}) rotate(${side * 38})`;
});

function Leaves() {
  return LEAVES.map((transform) => <path key={transform} d={LEAF} transform={transform} />);
}

/**
 * The rule between courses, drawn as a laurel sprig like the wreath of the
 * Rosers emblem: one arched stem with pointed leaves running out from the
 * middle, smaller towards the tips.
 */
export function SwellRule({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 48"
      className={cn("h-9 w-48 text-gold md:h-11 md:w-56", className)}
      fill="currentColor"
    >
      <path d={ARC} fill="none" stroke="currentColor" strokeWidth={0.8} strokeLinecap="round" />
      <Leaves />
      <g transform={`translate(${MID * 2} 0) scale(-1 1)`}>
        <Leaves />
      </g>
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
