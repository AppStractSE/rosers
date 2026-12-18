import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";

export default function CtaBand() {
  const t = useTranslations("Cta");

  return (
    <section className="border-t border-brass/15">
      <Reveal className="container-luxe flex flex-col items-center py-32 text-center md:py-52">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.05] font-extralight text-gold md:text-6xl">
          {t("title")}
        </h2>
        <p className="mt-8 max-w-xl font-serif text-lg text-ivory md:text-xl">
          {t("text")}
        </p>
        <ButtonLink href="/contact" className="mt-12">
          {t("button")}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
