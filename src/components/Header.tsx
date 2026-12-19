"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { Pathname } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { contact, socials } from "@/lib/site";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import LocaleSwitcher from "./LocaleSwitcher";
import SocialIcon from "./SocialIcon";

const menuItems = [
  { href: "/", key: "home", image: "/hero-image-homepage.webp" },
  { href: "/events", key: "events", image: "/hero-image-global-events.webp" },
  {
    href: "/consulting",
    key: "consulting",
    image: "/hero-image-what-we-do.webp",
  },
  { href: "/about", key: "about", image: "/bengt-portrait-color-v2.webp" },
  { href: "/contact", key: "contact", image: "/hero-image-concept.webp" },
] as const satisfies ReadonlyArray<{
  href: Pathname;
  key: string;
  image: string;
}>;

const navItems = menuItems.filter(
  ({ key }) => key !== "home" && key !== "contact",
);

function Wordmark({ onClick }: { onClick?: () => void }) {
  const t = useTranslations("Nav");
  return (
    <Link
      onClick={onClick}
      href="/"
      className="text-gold flex w-fit flex-col items-stretch pt-2.5 pb-1.5 leading-none uppercase"
    >
      {/* The negative margin takes back the tracking after the last S, so
          the tagline below can run edge to edge with the name. */}
      <span className="-mr-[0.055em] font-serif text-[1.65rem] font-light tracking-[0.055em] md:text-[2.6rem]">
        Rosers
      </span>
      <span className="sr-only">{t("tagline")}</span>
      <span
        aria-hidden
        className="text-brass -mt-0.5 flex justify-between font-sans text-[0.5rem] whitespace-pre md:-mt-1.5"
      >
        {Array.from(t("tagline")).map((ch, i) => (
          <span key={i}>{ch}</span>
        ))}
      </span>
    </Link>
  );
}

export default function Header() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<Pathname | null>(null);
  const activeImage =
    preview ??
    menuItems.find(
      ({ href }) => pathname === href || pathname.startsWith(href + "/"),
    )?.href ??
    "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = menu.current;
    if (!open || !dialog) return;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="bg-gold text-ink-900 sr-only z-60 px-4 py-2 font-sans text-xs focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t("skipToContent")}
      </a>
      <header
        className={cn(
          "ease-luxe fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700",
          scrolled && !open
            ? "border-brass/15 bg-ink-900/80 border-b backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "masthead ease-luxe grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-700",
            scrolled ? "h-14 md:h-16" : "h-18 md:h-28",
          )}
        >
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => {
                setPreview(null);
                setOpen(true);
              }}
              aria-label={t("menu")}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="group text-gold hover:text-brass -ml-2 flex min-h-11 items-center gap-3 justify-self-start p-2 font-sans text-[0.6875rem] tracking-[0.2em] uppercase transition-colors duration-300"
            >
              <span aria-hidden className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-2/3 bg-current transition-all duration-500 group-hover:w-full" />
              </span>
              <span className="xs:inline hidden">{t("menu")}</span>
            </button>

            {scrolled && (
              <nav className="text-gold hidden items-center gap-6 font-sans text-[0.6875rem] tracking-[0.14em] uppercase xl:flex">
                {navItems.map(({ href, key }) => (
                  <Link
                    key={href}
                    href={href}
                    className="hover-line hover:text-brass py-2"
                    aria-current={
                      pathname === href || pathname.startsWith(href + "/")
                        ? "page"
                        : undefined
                    }
                  >
                    {t(key)}
                  </Link>
                ))}
              </nav>
            )}
          </div>
          {/* Centre: wordmark */}
          <div className="col-start-2">
            <Wordmark />
          </div>

          {/* Right: contact, then SV | EN */}
          <div className="col-start-3 flex items-center justify-end gap-9">
            <Link
              href="/contact"
              className="hover-line text-gold hover:text-brass hidden py-3.5 font-sans text-[0.6875rem] tracking-[0.2em] uppercase sm:inline-block"
            >
              {t("contact")}
            </Link>
            <LocaleSwitcher className="-mr-1" />
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        id="mobile-menu"
        aria-label={t("menu")}
        onCancel={() => setOpen(false)}
        className="bg-ink-950 text-ivory fixed inset-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto open:flex"
      >
        <div className="masthead grid h-20 shrink-0 grid-cols-[1fr_auto_1fr] items-center md:h-28 lg:w-1/2">
          <div className="col-start-2">
            <Wordmark onClick={() => setOpen(false)} />
          </div>
          <button
            type="button"
            aria-label={t("close")}
            autoFocus
            onClick={() => setOpen(false)}
            className="hover:text-brass text-gold col-start-1 row-start-1 -ml-2 flex min-h-11 items-center gap-3 justify-self-start p-2 font-sans text-[0.6875rem] tracking-[0.2em] uppercase"
          >
            <X aria-hidden className="size-5" strokeWidth={1} />
            <span className="xs:inline hidden">{t("close")}</span>
          </button>
        </div>

        <div className="masthead grid flex-1 py-5 lg:w-1/2">
          <nav className="flex flex-col justify-center gap-1 md:gap-2">
            {menuItems.map((item, i) => (
              <Link
                key={item.href}
                onMouseEnter={() => setPreview(item.href)}
                onFocus={() => setPreview(item.href)}
                onClick={() => setOpen(false)}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                style={{ animationDelay: i * 55 + "ms" }}
                className={cn(
                  "hover-line animate-fade-up w-fit py-2 font-serif text-[clamp(2.25rem,min(12vw,8svh),4.5rem)] leading-none font-extralight transition-colors lg:text-[clamp(2.6rem,min(6vw,9svh),5.75rem)]",
                  activeImage === item.href
                    ? "text-gold"
                    : "text-ivory hover:text-gold",
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          {open && (
            <div className="fixed inset-y-0 right-0 hidden w-1/2 lg:block">
              {menuItems.map(({ href, image }) => (
                <Image
                  key={href}
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) max(50vw, 130svh), 1px"
                  className={cn(
                    "ease-luxe object-cover transition-opacity duration-500",
                    href === "/" && "object-[32%_center]",
                    activeImage === href ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          )}
        </div>
        <div className="masthead border-brass/15 flex flex-wrap items-end justify-between gap-6 border-t py-6 lg:w-1/2">
          <div className="text-ivory space-y-2 font-sans text-xs tracking-wider">
            <a
              href={`mailto:${contact.email}`}
              className="hover-line hover:text-gold block w-fit"
            >
              {contact.email}
            </a>
            <a
              href={contact.phoneHref}
              className="hover-line hover:text-gold block w-fit"
            >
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
                className="text-ivory hover:text-gold transition-colors"
              >
                <SocialIcon name={s.name} className="size-4" />
              </a>
            ))}
            <LocaleSwitcher />
          </div>
        </div>
      </dialog>
    </>
  );
}
