import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/sections/PageHero";
import SocialIcon from "@/components/SocialIcon";
import { Prose } from "@/components/ui/Typography";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { contact, socials } from "@/lib/site";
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
    image: "/hero-image-contact.webp",
  });
}

export default function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Contact");

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        image="/hero-image-contact.webp"
      />

      <section className="container-luxe py-24 md:py-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <Prose text={t("text")} />
            <dl className="mt-14 space-y-8 border-t border-brass/15 pt-10">
              <div>
                <dt className="eyebrow">{t("email")}</dt>
                <dd className="mt-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-serif text-2xl text-gold transition-colors hover:text-ivory"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("phone")}</dt>
                <dd className="mt-3">
                  <a
                    href={contact.phoneHref}
                    className="font-serif text-2xl text-gold transition-colors hover:text-ivory"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("follow")}</dt>
                <dd className="mt-4 flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="grid size-11 place-items-center border border-brass/30 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
                    >
                      <SocialIcon name={s.name} className="size-4" />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal
            delay={150}
            className="border border-brass/15 bg-ink-850 p-6 sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-14"
          >
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
