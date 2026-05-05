"use client";

import Link from "next/link";
import { LANGS, T, type Lang } from "@/lib/translations";

type Props = {
  lang: Lang;
  setLang: (l: Lang) => void;
  active: "vision" | "manual";
};

const navLabels: Record<Lang, { vision: string; manual: string }> = {
  pt: { vision: "Visão", manual: "Manual" },
  en: { vision: "Vision", manual: "Manual" },
  es: { vision: "Visión", manual: "Manual" },
};

export function Header({ lang, setLang, active }: Props) {
  const t = T[lang];
  const labels = navLabels[lang];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-pale/85 border-b border-salus-200/50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-salus-400 to-salus-700 grid place-items-center text-white font-bold text-sm shadow-sm">
            S
          </div>
          <div className="leading-tight">
            <div className="font-bold text-deep">{t.brand}</div>
            <div className="text-[11px] text-slate-500 hidden sm:block">{t.tagline}</div>
          </div>
        </Link>

        <nav className="hidden sm:flex items-center gap-1 rounded-full bg-slate-100 p-1">
          <Link
            href="/"
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
              active === "vision"
                ? "bg-white text-deep shadow-sm"
                : "text-slate-500 hover:text-deep"
            }`}
          >
            {labels.vision}
          </Link>
          <Link
            href="/aprender"
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
              active === "manual"
                ? "bg-white text-deep shadow-sm"
                : "text-slate-500 hover:text-deep"
            }`}
          >
            {labels.manual}
          </Link>
        </nav>

        <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                lang === l.code
                  ? "bg-white text-deep shadow-sm"
                  : "text-slate-500 hover:text-deep"
              }`}
              aria-pressed={lang === l.code}
              aria-label={l.label}
            >
              <span className="mr-1">{l.flag}</span>
              <span className="uppercase tracking-wide">{l.code}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="sm:hidden flex justify-center gap-1 pb-3 -mt-2 px-6">
        <Link
          href="/"
          className={`px-4 py-1 text-xs font-semibold rounded-full transition-all ${
            active === "vision" ? "bg-slate-100 text-deep" : "text-slate-500"
          }`}
        >
          {labels.vision}
        </Link>
        <Link
          href="/aprender"
          className={`px-4 py-1 text-xs font-semibold rounded-full transition-all ${
            active === "manual" ? "bg-slate-100 text-deep" : "text-slate-500"
          }`}
        >
          {labels.manual}
        </Link>
      </div>
    </header>
  );
}
