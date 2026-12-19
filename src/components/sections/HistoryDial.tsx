"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(motionQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export interface HistoryItem {
  year: string;
  title: string;
  text: string;
  image?: string;
}

interface Labels {
  previous: string;
  next: string;
  play: string;
  pause: string;
}

// Dial geometry, in SVG user units.
const W = 1200;
const H = 560;
const CX = W / 2;
const CY = 640;
const R = 540;
const STEP = 15; // degrees between years
const AUTOPLAY_MS = 6500;

const ticks = Array.from({ length: 180 }, (_, i) => i * 2);

export default function HistoryDial({
  items,
  labels,
}: {
  items: HistoryItem[];
  labels: Labels;
}) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  // Autoplay by default, unless the visitor prefers reduced motion.
  const [userPlaying, setPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reducedMotion;
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  // Rotary drag: the dial turns with the pointer around its centre and
  // settles on the nearest year when let go.
  const drag = useRef<{
    id: number;
    x: number;
    startAngle: number;
    startIndex: number;
    captured: boolean;
  } | null>(null);
  const [dragRotation, setDragRotation] = useState<number | null>(null);

  const count = items.length;
  const go = (i: number) => setIndex(((i % count) + count) % count);
  const item = items[index];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const running =
    playing &&
    inView &&
    dragRotation === null &&
    (!hovered || userPlaying === true);

  const pointerAngle = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    const cx = r.left + (CX / W) * r.width;
    const cy = r.top + (CY / H) * r.height;
    return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
  };

  const onDialDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || !svgRef.current) return;
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      startAngle: pointerAngle(e),
      startIndex: index,
      captured: false,
    };
  };

  const onDialMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.captured) {
      // Small movements stay clicks on a year.
      if (Math.abs(e.clientX - d.x) < 6) return;
      d.captured = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    let delta = pointerAngle(e) - d.startAngle;
    delta = ((((delta + 180) % 360) + 360) % 360) - 180;
    // Turned position in degrees, with resistance past the first and last year.
    const max = (count - 1) * STEP;
    let pos = d.startIndex * STEP - delta;
    if (pos < 0) pos *= 0.3;
    else if (pos > max) pos = max + (pos - max) * 0.3;
    setDragRotation(-pos);
    const nearest = Math.min(count - 1, Math.max(0, Math.round(pos / STEP)));
    if (nearest !== index) setIndex(nearest);
  };

  const onDialUp = () => {
    drag.current = null;
    setDragRotation(null);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    }
  };

  return (
    <div
      ref={rootRef}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => setHovered(e.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
    >
      {/* Photo for the active year, crossfading. The archive photos are
          900px, so they sit at a width where they stay crisp. */}
      {items.some((it) => it.image) && (
        <div className="relative aspect-4/3 w-full max-w-3xl">
          {items.map((it, i) =>
            it.image ? (
              <Image
                key={it.year + i}
                src={it.image}
                alt={i === index ? it.title : ""}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className={cn(
                  "ease-luxe object-cover transition-opacity duration-1000",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              />
            ) : null,
          )}
        </div>
      )}

      <div className="min-w-0 overflow-hidden">
        {/* Dial */}
        <div
          className="relative mx-auto max-w-6xl cursor-grab touch-pan-y [mask-image:linear-gradient(to_right,transparent,black_12%_88%,transparent)] select-none active:cursor-grabbing"
          onPointerDown={onDialDown}
          onPointerMove={onDialMove}
          onPointerUp={onDialUp}
          onPointerCancel={onDialUp}
        >
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="relative left-1/2 block w-[190%] max-w-none -translate-x-1/2 overflow-visible [mask-image:linear-gradient(to_bottom,black_45%,transparent_92%)] sm:w-[145%]"
            aria-hidden
          >
            <circle
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.12}
            />
            <g
              style={{
                transform: `rotate(${dragRotation ?? -index * STEP}deg)`,
                transformOrigin: `${CX}px ${CY}px`,
                transition:
                  dragRotation === null
                    ? "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)"
                    : "none",
              }}
            >
              {ticks.map((deg) => (
                <line
                  key={deg}
                  x1={CX}
                  x2={CX}
                  y1={CY - R}
                  y2={CY - R + (deg % 10 === 0 ? 14 : 8)}
                  stroke="currentColor"
                  strokeOpacity={deg % 10 === 0 ? 0.35 : 0.18}
                  transform={`rotate(${deg} ${CX} ${CY})`}
                />
              ))}
              {items.map((it, i) => (
                <g
                  key={it.year + i}
                  transform={`rotate(${i * STEP} ${CX} ${CY})`}
                  onClick={() => go(i)}
                  className="cursor-pointer"
                >
                  <line
                    x1={CX}
                    x2={CX}
                    y1={CY - R}
                    y2={CY - R + 26}
                    stroke={
                      i === index ? "var(--color-gold)" : "var(--color-brass)"
                    }
                    strokeOpacity={i === index ? 1 : 0.5}
                    strokeWidth={1.5}
                  />
                  <text
                    x={CX}
                    y={CY - R - 22}
                    textAnchor="middle"
                    className={cn(
                      "font-serif text-[25px] transition-[fill,opacity] duration-700",
                      i === index ? "fill-gold" : "fill-brass hover:fill-gold",
                    )}
                  >
                    {it.year}
                  </text>
                </g>
              ))}
            </g>
            {/* Fixed pointer */}
            <circle cx={CX} cy={CY - R} r={7} fill="var(--color-gold)" />
            <line
              x1={CX}
              x2={CX}
              y1={CY - R}
              y2={CY - R + 34}
              stroke="var(--color-gold)"
              strokeWidth={2}
            />
          </svg>

          {/* Keep the chapter in normal flow so longer translations fit. */}
          <div
            key={index}
            aria-live={running ? "off" : "polite"}
            className="animate-fade-up relative -mt-[56%] px-2 text-center sm:-mt-[43%]"
          >
            <p className="text-gold font-serif text-[clamp(3rem,5vw,4.5rem)] leading-none font-extralight">
              {item.year}
            </p>
            <h3 className="text-gold mt-3 font-serif text-2xl font-light md:text-3xl">
              {item.title}
            </h3>
            <p className="text-ivory mx-auto mt-3 min-h-[4.5em] max-w-[24em] font-serif text-lg leading-normal md:text-xl">
              {item.text}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="mx-auto mt-4 flex max-w-xl flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <ControlButton
              label={labels.previous}
              onClick={() => go(index - 1)}
            >
              <ChevronLeft className="size-4" strokeWidth={1.25} />
            </ControlButton>
            <ControlButton
              label={playing ? labels.pause : labels.play}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? (
                <Pause className="size-3.5" strokeWidth={1.25} />
              ) : (
                <Play className="size-3.5" strokeWidth={1.25} />
              )}
            </ControlButton>
            <ControlButton label={labels.next} onClick={() => go(index + 1)}>
              <ChevronRight className="size-4" strokeWidth={1.25} />
            </ControlButton>
          </div>
          <div className="bg-ivory/15 h-px w-40">
            <div
              key={`${index}-${playing}`}
              onAnimationEnd={() => go(index + 1)}
              className={cn(
                "dial-progress bg-gold h-full origin-left",
                playing ? "animate-[dial-progress_linear_both]" : "scale-x-0",
              )}
              style={{
                animationDuration: `${AUTOPLAY_MS}ms`,
                animationPlayState: running ? "running" : "paused",
              }}
            />
          </div>
        </div>
      </div>
      {/* Full history for screen readers */}
      <ol className="sr-only">
        {items.map((it, i) => (
          <li key={it.year + i}>
            {it.year}: {it.title}. {it.text}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="text-brass hover:text-gold grid size-11 place-items-center transition-colors"
    >
      {children}
    </button>
  );
}
