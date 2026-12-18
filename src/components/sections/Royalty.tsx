import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";

/**
 * The royal warrant as on rosers.se, set like a page of a programme: the
 * title centred, the text in two columns with a hairline rule between and a
 * gold initial, then the coat of arms, which comes into focus as it is
 * reached.
 * `flush`: no own padding or background; surrounding spacing sets the rhythm.
 */
export default function Royalty({ flush = false }: { flush?: boolean }) {
  const t = useTranslations("Royalty");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <section className={cn(!flush && "bg-ink-950 py-32 md:py-52")}>
      <div className="container-luxe flex flex-col items-center">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="text-gold mt-6 font-serif text-4xl leading-[1.05] font-extralight md:text-6xl">
            {t("title")}
          </h2>
        </Reveal>

        <Reveal
          delay={150}
          className="divide-brass/30 mt-14 grid max-w-4xl gap-8 md:mt-20 md:grid-cols-2 md:gap-0 md:divide-x"
        >
          {paragraphs.map((text, i) => (
            <p
              key={text}
              className={cn(
                "text-ivory font-serif text-lg leading-relaxed text-pretty md:text-xl",
                i === 0
                  ? "first-letter:text-gold first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:font-extralight md:pr-12 lg:pr-16"
                  : "md:pl-12 lg:pl-16",
              )}
            >
              {text}
            </p>
          ))}
        </Reveal>

        <Reveal className="mt-20 md:mt-28">
          <Image
            src="/riksvapnet.webp"
            alt={t("imageAlt")}
            width={640}
            height={640}
            sizes="(min-width: 768px) 24rem, 16rem"
            className="ease-luxe h-auto w-64 transition-[filter,opacity,scale] duration-[1800ms] in-data-[reveal=hidden]:scale-95 in-data-[reveal=hidden]:opacity-0 in-data-[reveal=hidden]:blur-md md:w-96"
          />
        </Reveal>
      </div>
    </section>
  );
}
