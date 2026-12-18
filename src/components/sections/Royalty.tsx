import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";

/**
 * The royal warrant as on rosers.se: eyebrow, title and text first, then the
 * coat of arms large beneath them.
 * `flush`: no own padding or background; surrounding spacing sets the rhythm.
 */
export default function Royalty({ flush = false }: { flush?: boolean }) {
  const t = useTranslations("Royalty");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <section className={cn(!flush && "bg-ink-950 py-32 md:py-52")}>
      <Reveal className="container-luxe">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="text-gold mt-6 font-serif text-4xl leading-[1.05] font-extralight md:text-6xl">
            {t("title")}
          </h2>
          {paragraphs.map((text) => (
            <p
              key={text}
              className="text-ivory mt-8 font-serif text-lg leading-relaxed text-balance md:text-xl"
            >
              {text}
            </p>
          ))}
          <Image
            src="/riksvapnet.webp"
            alt={t("imageAlt")}
            width={640}
            height={640}
            sizes="(min-width: 768px) 24rem, 16rem"
            className="mt-16 h-auto w-64 md:mt-20 md:w-96"
          />
        </div>
      </Reveal>
    </section>
  );
}
