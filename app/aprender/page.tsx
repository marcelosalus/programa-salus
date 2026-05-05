"use client";

import { useState } from "react";
import { T } from "@/lib/translations";
import { M, type ManualTranslation } from "@/lib/manual";
import { useLang } from "@/lib/use-lang";
import { Header } from "@/components/Header";

export default function Aprender() {
  const [lang, setLang] = useLang();
  const t = T[lang];
  const m = M[lang];

  return (
    <main className="min-h-screen">
      <Header lang={lang} setLang={setLang} active="manual" />
      <Hero m={m} />
      <ModuleSidebarLayout m={m} />
      <Closing m={m} />
      <Footer footer={t.footer} />
    </main>
  );
}

function Hero({ m }: { m: ManualTranslation }) {
  return (
    <section className="bg-deep text-white px-6 py-20 sm:py-28">
      <div className="max-w-5xl mx-auto fade-in">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-salus-300 mb-4">
          {m.meta.eyebrow}
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
          {m.meta.title}
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl leading-relaxed mb-10">
          {m.meta.subtitle}
        </p>
        <div className="flex flex-wrap gap-3 mb-12">
          <span className="px-4 py-1.5 rounded-full bg-white/10 text-sm font-medium border border-white/10">
            ⏱ {m.meta.readTime}
          </span>
          <span className="px-4 py-1.5 rounded-full bg-salus-500/20 text-sm font-medium border border-salus-400/30 text-salus-200">
            🚀 {m.meta.practiceTime}
          </span>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7 max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-salus-300 mb-4">
            {m.meta.howToUseTitle}
          </div>
          <ul className="space-y-2.5">
            {m.meta.howToUse.map((line, i) => (
              <li key={i} className="flex gap-3 text-sm sm:text-base text-slate-200">
                <span className="text-salus-400 font-bold shrink-0">{i + 1}.</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ModuleSidebarLayout({ m }: { m: ManualTranslation }) {
  return (
    <div className="bg-mist px-6 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[220px_1fr] gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-salus-700 mb-4">
              {m.modulesLabel}
            </div>
            <nav className="space-y-1">
              {m.modules.map((mod) => (
                <a
                  key={mod.number}
                  href={`#m${mod.number}`}
                  className="block py-2 px-3 rounded-lg text-sm text-slate-600 hover:bg-white hover:text-deep hover:shadow-sm transition-all"
                >
                  <span className="text-salus-500 font-bold mr-2">{mod.number}</span>
                  {mod.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>
        <div className="space-y-12">
          {m.modules.map((mod, idx) => (
            <ModuleCard
              key={mod.number}
              mod={mod}
              exerciseLabel={m.exerciseLabel}
              isLast={idx === m.modules.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ModuleCard({
  mod,
  exerciseLabel,
}: {
  mod: ManualTranslation["modules"][number];
  exerciseLabel: string;
  isLast: boolean;
}) {
  return (
    <article
      id={`m${mod.number}`}
      className="rounded-3xl bg-white border border-salus-200/60 shadow-sm p-6 sm:p-10 scroll-mt-28 fade-in"
    >
      <div className="flex items-start gap-5 mb-6">
        <div className="text-4xl sm:text-5xl font-bold text-salus-300 leading-none shrink-0">
          {mod.number}
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight mb-3">
            {mod.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {mod.intro}
          </p>
        </div>
      </div>

      <div className="space-y-6 mt-8">
        {mod.blocks.map((block, i) => (
          <div key={i}>
            {block.heading && (
              <h3 className="text-lg sm:text-xl font-semibold text-deep mb-3">
                {block.heading}
              </h3>
            )}
            {Array.isArray(block.body) ? (
              <ul className="space-y-2">
                {block.body.map((line, j) => (
                  <li key={j} className="flex gap-3 text-slate-700 leading-relaxed">
                    <span className="text-salus-500 font-bold shrink-0 mt-0.5">›</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-700 leading-relaxed">{block.body}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-salus-50 border-l-4 border-salus-500 p-5 sm:p-6">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-salus-700 mb-2">
          ✍ {exerciseLabel} — {mod.exercise.label}
        </div>
        <p className="text-deep leading-relaxed">{mod.exercise.body}</p>
      </div>
    </article>
  );
}

function Closing({ m }: { m: ManualTranslation }) {
  return (
    <section className="bg-deep text-white px-6 py-20 sm:py-28">
      <div className="max-w-3xl mx-auto text-center fade-in">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-6 leading-tight">
          {m.closing.title}
        </h2>
        <p className="text-lg text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto">
          {m.closing.body}
        </p>
        <div className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-salus-300 to-salus-100 bg-clip-text text-transparent">
          {m.closing.welcome}
        </div>
      </div>
    </section>
  );
}

function Footer({ footer }: { footer: string }) {
  return (
    <footer className="bg-deep text-slate-400 px-6 py-10 text-center text-sm border-t border-white/5">
      {footer}
    </footer>
  );
}
