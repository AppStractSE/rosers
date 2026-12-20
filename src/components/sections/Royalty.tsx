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
    "text-ivory font-serif text-lg leading-relaxed text-pretty text-center md:text-xl lg:text-left";

  return (
    <section className={cn(!flush && "bg-ink-950 py-28 md:py-36")}>
      <div className="container-luxe grid items-center justify-items-center gap-5 md:gap-8 lg:justify-items-stretch lg:grid-cols-2 lg:gap-20 xl:gap-28">
        <Reveal className="justify-self-center lg:order-2">
          <Image
            src="/riksvapnet.webp"
            alt={t("imageAlt")}
            width={640}
            height={640}
            sizes="(min-width: 1280px) 24rem, (min-width: 1024px) 20rem, clamp(4rem, 18.5vw, 10.5rem)"
            className="ease-luxe h-auto w-[clamp(4rem,18.5vw,10.5rem)] max-w-none transition-[filter,opacity,scale] duration-[1800ms] in-data-[reveal=hidden]:scale-95 in-data-[reveal=hidden]:opacity-0 in-data-[reveal=hidden]:blur-md lg:w-80 xl:w-96"
          />
        </Reveal>

        <Reveal delay={150} className="max-w-xl lg:order-1">
          <div className="text-center lg:text-left">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
          </div>
          <h2 className="text-gold mt-4 text-center font-serif text-[clamp(1.875rem,9vw,2.25rem)] leading-[1.05] font-extralight text-balance md:mt-6 md:text-6xl lg:text-left">
            {t("title")}
          </h2>
          <p
            className={cn(
              paragraph,
              "mt-5 md:mt-8 lg:mt-10 lg:first-letter:float-left lg:first-letter:mt-[0.36rem] lg:first-letter:mr-1.5 lg:first-letter:font-serif lg:first-letter:text-[4.5rem] lg:first-letter:leading-[0.74] lg:first-letter:font-extralight lg:first-letter:text-gold",
            )}
          >
            {first}
          </p>
          <p className={cn(paragraph, "mt-4 md:mt-6")}>{second}</p>
        </Reveal>
      </div>
    </section>
  );
}
