import Reveal from "@/components/Reveal";
import { Eyebrow, Heading, Prose } from "@/components/ui/Typography";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Royalty() {
  const t = useTranslations("Royalty");

  return (
    <section className="relative overflow-hidden bg-ink-850 py-24 md:py-36">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,206,164,0.07),transparent_60%)] lg:left-1/4"
      />
      <div className="container-luxe relative grid items-center gap-16 lg:grid-cols-12">
        <Reveal className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-md">
          <div className="relative">
            <div aria-hidden className="absolute -inset-8 rounded-full border border-brass/15" />
            <div aria-hidden className="absolute -inset-16 rounded-full border border-brass/10" />
            <Image
              src="/riksvapnet.webp"
              alt={t("imageAlt")}
              width={960}
              height={960}
              sizes="(min-width: 1024px) 28rem, 20rem"
              className="relative h-auto w-full"
            />
          </div>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <Heading className="mt-6">{t("title")}</Heading>
          <Prose text={t("text")} className="mt-10" />
        </Reveal>
      </div>
    </section>
  );
}
