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
      className={cn(
        "flex items-center gap-1 font-sans text-[0.6875rem] font-normal",
        className,
      )}
    >
      {routing.locales.map((lang, i) => (
        <span key={lang} className="flex items-center gap-1">
          {i > 0 && (
            <span aria-hidden className="text-brass">
              |
            </span>
          )}
          <button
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
              "min-h-11 px-1 py-2 tracking-[0.15em] uppercase transition-colors",
              lang === locale
                ? "hover-line text-gold bg-[length:100%_1px]"
                : "hover-line text-gold hover:text-brass",
            )}
          >
            {lang}
          </button>
        </span>
      ))}
    </div>
  );
}
