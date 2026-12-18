import Crest from "@/components/Crest";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section className="wrap flex min-h-[70svh] flex-col items-center justify-center py-24 text-center">
      <Crest className="size-16" />
      <p className="label mt-8 text-gold">404</p>
      <h1 className="headline mt-5 text-4xl md:text-5xl">{t("title")}</h1>
      <p className="mt-6 max-w-lg font-serif text-xl text-ink-soft italic">{t("text")}</p>
      <ButtonLink href="/" className="mt-12">
        {t("cta")}
      </ButtonLink>
    </section>
  );
}
