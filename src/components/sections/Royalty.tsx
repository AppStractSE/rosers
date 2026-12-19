import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";

/**
 * The royal warrant as a ceremonial spread: the title centred, and beneath it
 * the coat of arms between two columns of text, the first opening with a
 * gold initial. The arms come into focus as they are reached.
 * `flush`: no own padding or background; surrounding spacing sets the rhythm.
 */
export default function Royalty({ flush = false }: { flush?: boolean }) {
  const t = useTranslations("Royalty");
  const [first, second] = t.raw("paragraphs") as string[];

  const paragraph =
    "text-ivory font-serif text-lg leading-relaxed text-pretty md:text-xl";

  return (
    <section className={cn(!flush && "bg-ink-950 py-28 md:py-36")}>
      <div className="container-luxe">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="text-gold mt-6 font-serif text-4xl leading-[1.05] font-extralight md:text-6xl">
            {t("title")}
          </h2>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-6xl items-center gap-12 md:mt-20 lg:grid-cols-[1fr_auto_1fr] lg:gap-16 xl:gap-20">
          <Reveal className="order-2 lg:order-1">
            <p
              className={cn(
                paragraph,
                "first-letter:text-gold first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:font-extralight",
              )}
            >
              {first}
            </p>
          </Reveal>

          <Reveal className="order-1 justify-self-center lg:order-2">
            <Image
              src="/riksvapnet.webp"
              alt={t("imageAlt")}
              width={640}
              height={640}
              sizes="(min-width: 1024px) 18rem, 14rem"
              className="ease-luxe h-auto w-56 transition-[filter,opacity,scale] duration-[1800ms] in-data-[reveal=hidden]:scale-95 in-data-[reveal=hidden]:opacity-0 in-data-[reveal=hidden]:blur-md lg:w-64 xl:w-72"
            />
          </Reveal>

          <Reveal delay={150} className="order-3">
            <p className={paragraph}>{second}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
