"use client";

import { locales } from "@/lib/i18n";
import { useI18n } from "@/components/language-provider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={`inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-0.5 ${
        compact ? "" : "w-full"
      }`}
    >
      {locales.map((option) => {
        const active = option === locale;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setLocale(option)}
            aria-pressed={active}
            className={`flex-1 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase transition ${
              active
                ? "bg-zinc-900 text-white shadow-sm"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {t.language[option]}
          </button>
        );
      })}
    </div>
  );
}
