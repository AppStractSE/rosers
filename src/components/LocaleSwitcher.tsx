"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useTransition } from "react";

export default function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn("flex items-center gap-3 font-sans text-[0.75rem] font-medium tracking-[0.18em] uppercase", className)}
    >
      {routing.locales.map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          disabled={isPending || lang === locale}
          aria-current={lang === locale ? "true" : undefined}
          onClick={() =>
            startTransition(() => {
              router.replace(
                { pathname, params } as Parameters<typeof router.replace>[0],
                { locale: lang, scroll: false },
              );
            })
          }
          className={cn(
            "py-2 uppercase tracking-[inherit] transition-colors",
            lang === locale
              ? "text-current underline decoration-gold underline-offset-[6px]"
              : "opacity-50 hover:opacity-100",
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
