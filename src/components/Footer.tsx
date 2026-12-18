import { Link } from "@/i18n/navigation";
import { contact, socials } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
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
    <footer className="relative overflow-hidden border-t border-brass/15 bg-ink-950">
      <div className="container-luxe pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="/rosers_logo.svg"
              alt=""
              width={56}
              height={56}
              className="mb-8 size-14 opacity-90"
            />
            <p className="font-serif text-6xl font-extralight tracking-[0.22em] text-gold uppercase md:text-7xl">
              Rosers
            </p>
            <p className="mt-5 max-w-sm font-serif text-xl leading-relaxed text-ivory/60">
              {t("tagline")}
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow mb-6">{t("explore")}</p>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="font-serif text-lg text-ivory/80 transition-colors hover:text-gold"
                    >
                      {nav(l.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-6">{t("contact")}</p>
              <ul className="space-y-3 font-serif text-lg text-ivory/80">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-gold"
                  >
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.phoneHref}
                    className="transition-colors hover:text-gold"
                  >
                    {contact.phone}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-6">{t("follow")}</p>
              <ul className="space-y-3">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 font-serif text-lg text-ivory/80 transition-colors hover:text-gold"
                    >
                      <SocialIcon name={s.name} className="size-4 text-brass" />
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

        <div className="mt-20 flex flex-col gap-4 border-t border-brass/15 pt-8 font-sans text-[0.625rem] tracking-[0.2em] text-ivory/45 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Rosers Event & Gastronomi · {t("rights")}
          </p>
          <div className="flex items-center gap-8">
            <LocaleSwitcher />
            <a
              href="https://www.appstract.se"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold"
            >
              {t("webDesignBy")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
