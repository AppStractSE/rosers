import { useTranslations } from "next-intl";
import Image from "next/image";

export default function RoyalWarrant() {
  const t = useTranslations("Royal");
  return (
    <section className="bg-ink text-paper">
      <div className="wrap grid items-center gap-14 py-24 md:grid-cols-2 md:gap-20 md:py-32">
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <Image
            src="/riksvapnet.webp"
            alt={t("imageAlt")}
            fill
            sizes="(min-width: 768px) 28rem, 90vw"
            className="object-contain"
          />
        </div>
        <div>
          <h2 className="headline text-3xl text-gold md:text-4xl">{t("title")}</h2>
          <p className="mt-8 font-serif text-[1.375rem] leading-[1.6] text-paper/80">
            {t("text")}
          </p>
        </div>
      </div>
    </section>
  );
}
