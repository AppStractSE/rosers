import { Link } from "@/i18n/navigation";
import { contact, socials } from "@/lib/site";
import { useTranslations } from "next-intl";
import Crest from "./Crest";

const links = [
  { href: "/events", key: "events" },
  { href: "/consulting", key: "consulting" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export default function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");

  return (
    <footer className="bg-ink text-paper">
      <div className="wrap flex flex-col items-center pt-20 pb-10 text-center md:pt-24">
        <Crest className="size-20" />
        <p className="mt-6 font-sans text-xl font-medium tracking-[0.4em] uppercase">
          Rosers
        </p>
        <p className="mt-2 font-serif text-lg text-paper/60 italic">
          {nav("tagline")}
        </p>

        <nav className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-sans text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors hover:text-gold"
            >
              {nav(l.key)}
            </Link>
          ))}
        </nav>

        <div className="mt-10 flex flex-col gap-2 font-serif text-lg text-paper/80 sm:flex-row sm:gap-8">
          <a href={`mailto:${contact.email}`} className="transition-colors hover:text-gold">
            {contact.email}
          </a>
          <a href={contact.phoneHref} className="transition-colors hover:text-gold">
            {contact.phone}
          </a>
        </div>

        <div className="mt-6 flex gap-6 font-serif text-lg text-paper/80">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="italic transition-colors hover:text-gold"
            >
              {s.name}
            </a>
          ))}
        </div>

        <div className="mt-20 flex w-full flex-col gap-3 border-t border-paper/15 pt-8 font-sans text-[0.6875rem] tracking-[0.12em] text-paper/50 uppercase sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Rosers Event & Gastronomi. {t("rights")}
          </p>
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
    </footer>
  );
}
