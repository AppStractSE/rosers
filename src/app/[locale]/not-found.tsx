import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section className="container-luxe flex min-h-svh flex-col items-start justify-center pt-32 pb-24">
      <p aria-hidden className="font-serif text-[8rem] leading-none font-extralight text-transparent [-webkit-text-stroke:1px_var(--color-brass)] md:text-[12rem]">
        404
      </p>
      <h1 className="mt-6 font-serif text-4xl font-extralight text-gold md:text-6xl">
        {t("title")}
      </h1>
      <p className="mt-6 max-w-lg font-serif text-xl text-ivory/90">
        {t("text")}
      </p>
      <ButtonLink href="/" className="mt-12">
        {t("cta")}
      </ButtonLink>
    </section>
  );
}
