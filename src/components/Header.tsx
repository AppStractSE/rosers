"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { StaticPathname } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { contact } from "@/lib/site";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Crest from "./Crest";
import LocaleSwitcher from "./LocaleSwitcher";

const navItems = [
  { href: "/events", key: "events" },
  { href: "/consulting", key: "consulting" },
  { href: "/about", key: "about" },
] as const satisfies ReadonlyArray<{ href: StaticPathname; key: string }>;

const navLink =
  "font-sans text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300 hover:text-gold";

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Rosers">
      <Crest priority className="size-10 md:size-11" />
      <span className="font-sans text-[1.0625rem] font-medium tracking-[0.32em] uppercase md:text-[1.1875rem]">
        Rosers
      </span>
    </Link>
  );
}

export default function Header() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-60 bg-ink px-4 py-2 font-sans text-xs text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t("skipToContent")}
      </a>
      <header className="sticky top-0 z-50 border-b border-silver/70 bg-paper/95 backdrop-blur-md">
        <div className="wrap grid h-20 grid-cols-[1fr_auto_1fr] items-center md:h-24">
          <nav aria-label={t("menu")} className="hidden items-center gap-10 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(navLink, isActive(item.href) && "text-gold")}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="col-start-1 lg:col-start-2">
            <Brand />
          </div>

          <div className="col-start-3 flex items-center justify-end gap-8">
            <LocaleSwitcher className="hidden lg:flex" />
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className={cn(navLink, "hidden lg:inline", isActive("/contact") && "text-gold")}
            >
              {t("contact")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(navLink, "-mr-2 p-2 lg:hidden")}
            >
              {t("menu")}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t("menu")}
        inert={!open}
        className={cn(
          "fixed inset-0 z-55 flex flex-col bg-paper transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="wrap flex h-20 items-center justify-between border-b border-silver/70">
          <Brand />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className={cn(navLink, "-mr-2 p-2")}
          >
            {t("close")}
          </button>
        </div>

        <nav className="wrap flex flex-1 flex-col justify-center gap-7">
          {[{ href: "/", key: "home" } as const, ...navItems, { href: "/contact", key: "contact" } as const].map(
            (item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "headline text-3xl transition-colors hover:text-gold",
                  pathname === item.href && "text-gold",
                )}
              >
                {t(item.key)}
              </Link>
            ),
          )}
        </nav>

        <div className="wrap flex items-end justify-between gap-6 border-t border-silver/70 py-8">
          <div className="space-y-1 font-serif text-lg">
            <a href={`mailto:${contact.email}`} className="block hover:text-gold">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="block hover:text-gold">
              {contact.phone}
            </a>
          </div>
          <LocaleSwitcher />
        </div>
      </div>
    </>
  );
}
