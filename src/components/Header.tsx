"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { Pathname } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { contact, socials } from "@/lib/site";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import LocaleSwitcher from "./LocaleSwitcher";
import SocialIcon from "./SocialIcon";

const navItems = [
  { href: "/events", key: "events" },
  { href: "/consulting", key: "consulting" },
  { href: "/about", key: "about" },
] as const satisfies ReadonlyArray<{ href: Pathname; key: string }>;

function Wordmark({ tagline }: { tagline: string }) {
  return (
    <Link href="/" className="group flex flex-col items-center leading-none">
      <span className="font-serif text-[1.65rem] font-light tracking-[0.28em] text-gold uppercase md:text-[2rem]">
        Rosers
      </span>
      <span className="mt-1.5 font-sans text-[0.5rem] tracking-[0.42em] text-brass uppercase md:text-[0.5625rem]">
        {tagline}
      </span>
    </Link>
  );
}

export default function Header() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-60 bg-gold px-4 py-2 font-sans text-xs text-ink-900 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t("skipToContent")}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-luxe",
          scrolled && !open
            ? "border-b border-brass/15 bg-ink-900/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        {!scrolled && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-ink-950/70 to-transparent"
          />
        )}
        <div
          className={cn(
            "container-luxe grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-700 ease-luxe",
            scrolled ? "h-18" : "h-22 md:h-26",
          )}
        >
          <nav
            aria-label={t("menu")}
            className="hidden items-center gap-9 lg:flex"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-2 font-sans text-[0.6875rem] tracking-[0.26em] uppercase transition-colors duration-300",
                    active ? "text-gold" : "text-ivory/80 hover:text-gold",
                  )}
                >
                  {t(item.key)}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px bg-gold transition-transform duration-500 ease-luxe",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="col-start-2">
            <Wordmark tagline={t("tagline")} />
          </div>

          <div className="col-start-3 flex items-center justify-end gap-6">
            <LocaleSwitcher className="hidden lg:flex" />
            <Link
              href="/contact"
              className="hidden border border-gold/50 px-5 py-2.5 font-sans text-[0.6875rem] tracking-[0.26em] text-gold uppercase transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-ink-900 lg:inline-block"
            >
              {t("contact")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="group -mr-2 flex items-center gap-3 p-2 font-sans text-[0.6875rem] tracking-[0.26em] text-ivory uppercase lg:hidden"
            >
              <span className="hidden xs:inline">{t("menu")}</span>
              <span aria-hidden className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-2/3 bg-current transition-all duration-500 group-hover:w-full" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t("menu")}
        inert={!open}
        className={cn(
          "fixed inset-0 z-55 flex flex-col bg-ink-950 transition-[opacity,visibility] duration-700 ease-luxe lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="container-luxe grid h-22 grid-cols-[1fr_auto_1fr] items-center">
          <div className="col-start-2">
            <Wordmark tagline={t("tagline")} />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="col-start-3 -mr-2 flex items-center justify-self-end gap-3 p-2 font-sans text-[0.6875rem] tracking-[0.26em] text-ivory uppercase"
          >
            <span className="hidden xs:inline">{t("close")}</span>
            <X aria-hidden className="size-5" strokeWidth={1} />
          </button>
        </div>

        <nav className="container-luxe flex flex-1 flex-col justify-center gap-2">
          {[{ href: "/", key: "home" } as const, ...navItems, { href: "/contact", key: "contact" } as const].map(
            (item, i) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
                className={cn(
                  "flex items-baseline gap-5 py-2 font-serif text-5xl font-extralight transition-[opacity,transform,color] duration-700 ease-luxe xs:text-6xl",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  pathname === item.href
                    ? "text-gold"
                    : "text-ivory hover:text-gold",
                )}
              >
                <span className="font-sans text-[0.625rem] tracking-[0.2em] text-brass">
                  0{i + 1}
                </span>
                {t(item.key)}
              </Link>
            ),
          )}
        </nav>

        <div className="container-luxe flex flex-wrap items-end justify-between gap-6 border-t border-brass/15 py-8">
          <div className="space-y-1 font-sans text-xs tracking-wider text-ivory/70">
            <a href={`mailto:${contact.email}`} className="block hover:text-gold">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="block hover:text-gold">
              {contact.phone}
            </a>
          </div>
          <div className="flex items-center gap-5">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="text-ivory/60 transition-colors hover:text-gold"
              >
                <SocialIcon name={s.name} className="size-4" />
              </a>
            ))}
            <LocaleSwitcher />
          </div>
        </div>
      </div>
    </>
  );
}
