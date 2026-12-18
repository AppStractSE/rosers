import ContactForm from "@/components/ContactForm";
import { PageIntro } from "@/components/ui/Typography";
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
  });
}

export default function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Contact");

  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />

      <section className="wrap pb-24 md:pb-36">
        <div className="grid gap-16 border-t border-silver/70 pt-16 md:grid-cols-12 md:gap-16 md:pt-20">
          <dl className="space-y-10 md:col-span-4">
            <div>
              <dt className="label text-gold">{t("email")}</dt>
              <dd className="mt-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="font-serif text-2xl transition-colors hover:text-gold"
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-gold">{t("phone")}</dt>
              <dd className="mt-3">
                <a
                  href={contact.phoneHref}
                  className="font-serif text-2xl transition-colors hover:text-gold"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-gold">{t("follow")}</dt>
              <dd className="mt-3 flex flex-col gap-1">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-2xl italic transition-colors hover:text-gold"
                  >
                    {s.name}
                  </a>
                ))}
              </dd>
            </div>
          </dl>

          <div className="md:col-span-7 md:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
