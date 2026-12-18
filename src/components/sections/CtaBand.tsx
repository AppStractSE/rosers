import Reveal from "@/components/Reveal";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Emblem } from "@/components/ui/Ornament";
import { useTranslations } from "next-intl";

/** `flush`: no rule above and no top padding; a divider sits above it instead. */
export default function CtaBand({ flush = false }: { flush?: boolean }) {
  const t = useTranslations("Cta");

  return (
    <section className={cn(!flush && "border-t border-brass/15")}>
      <Reveal
        className={cn(
          "container-luxe flex flex-col items-center text-center",
          flush ? "pb-32 md:pb-40" : "py-32 md:py-52",
        )}
      >
        <Emblem className="mb-8" />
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
