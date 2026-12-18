import Reveal from "@/components/Reveal";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";
import Image from "next/image";

/** The royal warrant as a single, centred piece. */
/** `flush`: no own padding or background; surrounding dividers set the rhythm. */
export default function Royalty({ flush = false }: { flush?: boolean }) {
  const t = useTranslations("Royalty");

  return (
    <section className={cn(!flush && "bg-ink-950 py-32 md:py-52")}>
      <Reveal className="container-luxe flex flex-col items-center text-center">
        <Image
          src="/riksvapnet.webp"
          alt={t("imageAlt")}
          width={960}
          height={960}
          sizes="(min-width: 768px) 30rem, 18rem"
          className="h-auto w-72 md:w-[30rem]"
        />
        <h2 className="mt-16 font-serif text-5xl leading-[1.05] font-extralight text-gold md:text-7xl">
          {t("title")}
        </h2>
        <p className="mt-8 max-w-2xl font-serif text-xl leading-relaxed text-ivory/90 md:text-2xl">
          {t("text")}
        </p>
      </Reveal>
    </section>
  );
}
