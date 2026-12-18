import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import { Prose } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { contact } from "@/lib/site";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return pageMetadata({
    locale: locale as Locale,
    href: "/contact",
    title: t("meta.title"),
    description: t("meta.description"),
    image: "/hero-image-concept.webp",
  });
}

export default function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Contact");

  return (
    <>
      <section className="container-luxe pt-28 pb-16 md:pt-44 md:pb-28">
        <h1 className="text-gold mb-9 font-serif text-5xl font-extralight md:mb-16 md:text-7xl">
          {t("title")}
        </h1>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <Prose text={t("text")} />
            <dl className="mt-7 space-y-5 lg:mt-10 lg:space-y-8">
              <div>
                <dt className="eyebrow">{t("email")}</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-gold hover:text-brass font-serif text-2xl transition-colors"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("phone")}</dt>
                <dd className="mt-1">
                  <a
                    href={contact.phoneHref}
                    className="text-gold hover:text-brass font-serif text-2xl transition-colors"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <div className="relative h-[min(65vw,65svh)]">
        <Image
          src="/hero-image-concept.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </>
  );
}
