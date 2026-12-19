import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Heading } from "@/components/ui/Typography";
import { useTranslations } from "next-intl";

export default function CtaBand({
  consulting = false,
}: {
  consulting?: boolean;
}) {
  const t = useTranslations("Cta");
  return (
    <section className="border-brass/20 border-t">
      <Reveal className="container-luxe flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center md:gap-12 md:py-24">
        <div>
          <Heading>{t(consulting ? "consulting" : "title")}</Heading>
          <p className="text-ivory mt-4 text-xl">{t("text")}</p>
        </div>
        <ButtonLink href="/contact" className="shrink-0">
          {t("button")}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
