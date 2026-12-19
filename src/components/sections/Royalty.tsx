import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";

/**
 * The royal warrant in two columns: the title and text on the left, the coat
 * of arms on the right; the first paragraph opens with a gold initial.
 * The arms come into focus as they are reached.
 * `flush`: no own padding or background; surrounding spacing sets the rhythm.
 */
export default function Royalty({ flush = false }: { flush?: boolean }) {
  const t = useTranslations("Royalty");
  const [first, second] = t.raw("paragraphs") as string[];

  const paragraph =
    "text-ivory font-serif text-lg leading-relaxed text-pretty md:text-xl";

  return (
    <section className={cn(!flush && "bg-ink-950 py-28 md:py-36")}>
      <div className="container-luxe flex flex-wrap items-center justify-center gap-x-[clamp(1.125rem,6vw,2rem)] gap-y-8 md:grid md:gap-16 lg:grid-cols-2 lg:gap-20 xl:gap-28">
        <Reveal className="justify-self-center lg:order-2">
          <Image
            src="/riksvapnet.webp"
            alt={t("imageAlt")}
            width={640}
            height={640}
            sizes="(min-width: 1024px) 24rem, (min-width: 768px) 14rem, 108px"
            className="ease-luxe h-auto w-[clamp(5rem,21vw,6.75rem)] max-w-none md:w-56 transition-[filter,opacity,scale] duration-[1800ms] in-data-[reveal=hidden]:scale-95 in-data-[reveal=hidden]:opacity-0 in-data-[reveal=hidden]:blur-md lg:w-80 xl:w-96"
          />
        </Reveal>

        <div className="text-gold max-w-[min(7em,58%)] font-serif text-[clamp(1.5625rem,6.6vw,2.375rem)] leading-[1.08] font-extralight md:hidden">
          {t("eyebrow")}
        </div>
        <Reveal delay={150} className="max-w-xl basis-full lg:order-1">
          <div className="hidden md:block">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
          </div>
          <h2 className="text-gold font-serif text-4xl leading-[1.05] font-extralight md:mt-6 md:text-6xl">
            {t("title")}
          </h2>
          <p
            className={cn(
              paragraph,
              "first-letter:text-gold mt-6 first-letter:float-left first-letter:mt-[0.32rem] first-letter:mr-1.5 first-letter:font-serif first-letter:text-[3.6rem] first-letter:leading-[0.74] first-letter:font-extralight md:mt-10 md:first-letter:mt-[0.36rem] md:first-letter:text-[4.5rem]",
            )}
          >
            {first}
          </p>
          <p className={cn(paragraph, "mt-6")}>{second}</p>
        </Reveal>
      </div>
    </section>
  );
}
