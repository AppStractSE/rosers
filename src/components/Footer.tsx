import { Link } from "@/i18n/navigation";
import { contact, socials } from "@/lib/site";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import LocaleSwitcher from "./LocaleSwitcher";
import SocialIcon from "./SocialIcon";

const links = [
  { href: "/", key: "home" },
  { href: "/events", key: "events" },
  { href: "/consulting", key: "consulting" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export default function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");

  return (
    <footer className="bg-ink-950 relative overflow-hidden">
      <div className="container-luxe pt-14 pb-10 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="text-gold hover:text-brass inline-flex items-center gap-4 transition-colors lg:flex-col lg:items-start lg:gap-6"
            >
              <Image
                src="/rosers_logo.svg"
                alt=""
                width={56}
                height={56}
                className="size-12 lg:size-14"
              />
              <span className="pt-1 font-serif text-4xl leading-none font-light tracking-[0.055em] uppercase lg:text-[2.6rem]">
                Rosers
              </span>
            </Link>
            <p className="text-ivory mt-3 max-w-sm font-serif text-lg leading-relaxed">
              {t("tagline")}
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Image
                src="/riksvapnet.webp"
                alt=""
                width={48}
                height={48}
                className="size-11"
              />
              <p className="eyebrow">{t("warrant")}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-8 lg:col-span-8">
            <div>
              <p className="eyebrow mb-4">{t("explore")}</p>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-ivory hover:text-gold font-serif text-lg transition-colors"
                    >
                      {nav(l.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 row-start-2 sm:col-span-1 sm:row-auto">
              <p className="eyebrow mb-4">{t("contact")}</p>
              <ul className="text-ivory space-y-2 font-serif text-lg">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-gold transition-colors"
                  >
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.phoneHref}
                    className="hover:text-gold transition-colors"
                  >
                    {contact.phone}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">{t("follow")}</p>
              <ul className="space-y-2">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group text-ivory hover:text-gold inline-flex items-center gap-2 font-serif text-lg transition-colors"
                    >
                      <SocialIcon name={s.name} className="text-brass size-4" />
                      {s.name}
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1}
                        className="size-4 opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-brass/15 text-brass mt-12 flex flex-wrap items-center justify-between gap-5 border-t pt-8 font-sans text-[0.625rem] tracking-[0.2em] uppercase lg:mt-20">
          <p className="w-full leading-relaxed md:w-auto">
            © {new Date().getFullYear()} Rosers Event & Gastronomi ·{" "}
            {t("rights")}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <LocaleSwitcher />
            <a href="#main" className="hover:text-gold flex items-center gap-2">
              {t("top")}{" "}
              <ArrowUp aria-hidden className="size-4" strokeWidth={1.4} />
            </a>
            <a
              href="https://www.appstract.se"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              {t("webDesignBy")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
