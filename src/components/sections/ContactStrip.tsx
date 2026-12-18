import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";

export default function ContactStrip() {
  const t = useTranslations("ContactStrip");
  return (
    <section className="border-t border-silver/70">
      <div className="wrap flex flex-col items-center py-24 text-center md:py-32">
        <h2 className="headline text-3xl md:text-4xl">{t("title")}</h2>
        <p className="mt-5 font-serif text-xl text-ink-soft italic md:text-2xl">
          {t("text")}
        </p>
        <ButtonLink href="/contact" className="mt-10">
          {t("button")}
        </ButtonLink>
      </div>
    </section>
  );
}
