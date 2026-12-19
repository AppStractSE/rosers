import Reveal from "@/components/Reveal";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import { contact } from "@/lib/site";
import { useTranslations } from "next-intl";

/**
 * The close of every subpage: an invitation rather than a form, as on a card,
 * on the lighter ground the home page ends on.
 * The title on the left; the e-mail address, the telephone number and a link
 * to the contact page on the right.
 */
export default function CtaBand({
  consulting = false,
}: {
  consulting?: boolean;
}) {
  const t = useTranslations("Cta");
  const c = useTranslations("Contact");

  const link = "hover-line text-gold hover:text-brass font-serif text-2xl";

  return (
    <section id="contact" className="bg-ink-800 py-24 md:py-36">
      <Reveal className="container-luxe grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-6">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <Heading className="mt-6">
            {t(consulting ? "consulting" : "title")}
          </Heading>
          <p className="text-ivory mt-6 font-serif text-xl">{t("text")}</p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <dl className="space-y-7">
            <div>
              <dt className="eyebrow">{c("email")}</dt>
              <dd className="mt-2">
                <a href={`mailto:${contact.email}`} className={link}>
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">{c("phone")}</dt>
              <dd className="mt-2">
                <a href={contact.phoneHref} className={link}>
                  {contact.phone}
                </a>
              </dd>
            </div>
          </dl>
          <ArrowLink href="/contact" className="mt-10">
            {t("button")}
          </ArrowLink>
        </div>
      </Reveal>
    </section>
  );
}
