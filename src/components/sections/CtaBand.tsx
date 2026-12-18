import Reveal from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function CtaBand({ image = "/event004.webp" }: { image?: string }) {
  const t = useTranslations("Cta");

  return (
    <section className="relative overflow-hidden">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-ink-950/80" />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-ink-900 via-transparent to-ink-950"
      />
      <Reveal className="container-luxe relative flex flex-col items-center py-32 text-center md:py-44">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.05] font-extralight text-gold md:text-6xl xl:text-7xl">
          {t("title")}
        </h2>
        <p className="mt-8 max-w-xl font-serif text-lg text-ivory/75 md:text-xl">
          {t("text")}
        </p>
        <ButtonLink href="/contact" className="mt-12">
          {t("button")}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
