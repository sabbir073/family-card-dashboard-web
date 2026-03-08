"use client";

import { useLocale } from "@/lib/i18n";

interface LanguageToggleProps {
  className?: string;
}

/**
 * BN | EN language toggle switch.
 * Updates the i18n locale context and persists the choice in localStorage.
 */
export function LanguageToggle({ className = "" }: LanguageToggleProps) {
  const { locale, toggleLocale } = useLocale();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={`
        relative inline-flex items-center gap-1 rounded-full border border-gray-300
        bg-white px-3 py-1.5 text-sm font-medium shadow-sm
        hover:bg-gray-50 transition-colors
        ${className}
      `}
      aria-label={`Switch language to ${locale === "bn" ? "English" : "Bangla"}`}
    >
      <span
        className={`transition-colors ${
          locale === "bn" ? "text-[#006a4e] font-bold" : "text-gray-400"
        }`}
      >
        বাং
      </span>
      <span className="text-gray-300">|</span>
      <span
        className={`transition-colors ${
          locale === "en" ? "text-[#006a4e] font-bold" : "text-gray-400"
        }`}
      >
        EN
      </span>
    </button>
  );
}
