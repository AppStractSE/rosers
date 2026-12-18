import Reveal from "@/components/Reveal";
import { SwellRule } from "@/components/ui/MenuCard";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";

/**
 * `flush`: no own padding or background; surrounding dividers set the rhythm.
 */
export default function Royalty({ flush = false }: { flush?: boolean }) {
  const t = useTranslations("Royalty");

  return (
    <section className={cn(!flush && "bg-ink-950 py-32 md:py-52")}>
      <Reveal className="container-luxe">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Image
            src="/riksvapnet.webp"
            alt={t("imageAlt")}
            width={640}
            height={640}
            sizes="(min-width: 768px) 16rem, 12rem"
            className="h-auto w-48 md:w-64"
          />
          <SwellRule className="mt-12" />
          <h2 className="mt-10 font-serif text-4xl leading-[1.05] font-extralight text-gold md:text-6xl">
            {t("title")}
          </h2>
          <p className="mt-8 max-w-xl font-serif text-lg leading-relaxed text-ivory md:text-xl">
            {t("text")}
          </p>
          <SwellRule className="mt-12" />
        </div>
      </Reveal>
    </section>
  );
}
