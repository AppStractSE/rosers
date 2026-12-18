import Reveal from "@/components/Reveal";
import { useTranslations } from "next-intl";

export default function Stats() {
  const t = useTranslations("Home");
  const stats = t.raw("stats") as Array<{ value: string; label: string }>;

  return (
    <section className="border-y border-brass/15 bg-ink-850">
      <div className="container-luxe">
        <dl className="grid grid-cols-2 gap-px bg-brass/15 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 100}
              className="bg-ink-850 px-4 py-10 md:px-8 md:py-14"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-serif text-4xl font-extralight text-gold tabular-nums md:text-6xl">
                  {stat.value}
                </span>
                <span className="mt-3 block max-w-56 font-sans text-[0.625rem] leading-relaxed tracking-[0.2em] text-ivory/60 uppercase md:text-[0.6875rem]">
                  {stat.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
