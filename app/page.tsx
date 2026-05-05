"use client";

import { useState } from "react";
import { T, type Translation } from "@/lib/translations";
import { useLang } from "@/lib/use-lang";
import { Header } from "@/components/Header";

export default function Home() {
  const [lang, setLang] = useLang();
  const t = T[lang];

  return (
    <main className="min-h-screen">
      <Header lang={lang} setLang={setLang} active="vision" />
      <Hero t={t} />
      <Vision t={t} />
      <Method t={t} />
      <Scripts t={t} />
      <Visit t={t} />
      <Growth t={t} />
      <Together t={t} />
      <Footer t={t} />
    </main>
  );
}

function Section({
  id,
  bg,
  children,
}: {
  id?: string;
  bg?: "white" | "mist" | "deep";
  children: React.ReactNode;
}) {
  const bgClass =
    bg === "deep"
      ? "bg-deep text-white"
      : bg === "white"
        ? "bg-pale"
        : "bg-mist";
  return (
    <section
      id={id}
      className={`${bgClass} px-6 py-20 sm:py-28 border-b border-salus-200/40`}
    >
      <div className="max-w-5xl mx-auto fade-in">{children}</div>
    </section>
  );
}

function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      className={`text-xs font-semibold uppercase tracking-[0.18em] mb-4 ${
        dark ? "text-salus-300" : "text-salus-600"
      }`}
    >
      {children}
    </div>
  );
}

function Hero({ t }: { t: Translation }) {
  return (
    <Section id="purpose" bg="white">
      <Eyebrow>{t.hero.eyebrow}</Eyebrow>
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
        {t.hero.title}{" "}
        <span className="bg-gradient-to-r from-salus-500 to-salus-800 bg-clip-text text-transparent">
          {t.hero.titleAccent}
        </span>
      </h1>
      <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed mb-14">
        {t.hero.subtitle}
      </p>
      <div className="grid sm:grid-cols-3 gap-5">
        {t.hero.pillars.map((p, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-salus-300 hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-salus-50 grid place-items-center text-salus-700 font-bold mb-4">
              {i + 1}
            </div>
            <h3 className="font-semibold text-base mb-2">{p.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 text-xs uppercase tracking-[0.3em] text-slate-400">
        ↓ {t.hero.scrollHint}
      </div>
    </Section>
  );
}

function Vision({ t }: { t: Translation }) {
  return (
    <Section id="vision" bg="mist">
      <Eyebrow>{t.vision.eyebrow}</Eyebrow>
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {t.vision.title}
      </h2>
      <p className="text-lg text-slate-600 mb-12">{t.vision.subtitle}</p>
      <div className="grid md:grid-cols-3 gap-5">
        {t.vision.questions.map((q, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white p-7 border border-slate-200 hover:shadow-lg transition-all"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-salus-600 mb-3">
              {q.horizon}
            </div>
            <p className="text-xl font-medium leading-snug">{q.question}</p>
          </div>
        ))}
      </div>
      <p className="mt-12 text-sm text-slate-500 italic max-w-2xl">{t.vision.note}</p>
    </Section>
  );
}

function Method({ t }: { t: Translation }) {
  return (
    <Section id="method" bg="white">
      <Eyebrow>{t.method.eyebrow}</Eyebrow>
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {t.method.title}
      </h2>
      <p className="text-lg text-slate-600 mb-12">{t.method.subtitle}</p>
      <ol className="space-y-4">
        {t.method.steps.map((s) => (
          <li
            key={s.number}
            className="rounded-2xl border border-salus-200/60 bg-white p-6 sm:p-7 flex gap-5 sm:gap-7 hover:border-salus-400 hover:shadow-md transition-all"
          >
            <div className="text-3xl sm:text-4xl font-bold text-salus-300 leading-none">
              {s.number}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-1.5">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Scripts({ t }: { t: Translation }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="scripts" bg="mist">
      <Eyebrow>{t.scripts.eyebrow}</Eyebrow>
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {t.scripts.title}
      </h2>
      <p className="text-lg text-slate-600 mb-10 max-w-3xl">{t.scripts.subtitle}</p>
      <div className="space-y-3">
        {t.scripts.categories.map((c, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              className={`rounded-2xl border bg-white transition-all ${
                isOpen ? "border-salus-400 shadow-md" : "border-slate-200"
              }`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                aria-expanded={isOpen}
              >
                <div>
                  <div className="font-bold text-base sm:text-lg mb-1">
                    {c.title}
                  </div>
                  <div className="text-sm text-slate-500 italic">{c.subtitle}</div>
                </div>
                <div
                  className={`shrink-0 w-8 h-8 rounded-full grid place-items-center transition-all ${
                    isOpen
                      ? "bg-salus-600 text-white rotate-45"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  +
                </div>
              </button>
              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 fade-in">
                  <blockquote className="border-l-4 border-salus-400 bg-salus-50/50 px-5 py-4 rounded-r-lg text-slate-800 leading-relaxed italic">
                    {c.body}
                  </blockquote>
                  <p className="mt-4 text-sm text-slate-600">
                    <span className="font-semibold text-salus-700">›</span> {c.why}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-2xl bg-deep text-white p-7 sm:p-9">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-salus-300 mb-4">
          {t.scripts.principlesTitle}
        </div>
        <ul className="space-y-3">
          {t.scripts.principles.map((p, i) => (
            <li key={i} className="flex gap-3 text-sm sm:text-base text-slate-100">
              <span className="text-salus-400 font-bold shrink-0">{i + 1}.</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Visit({ t }: { t: Translation }) {
  return (
    <Section id="visit" bg="white">
      <Eyebrow>{t.visit.eyebrow}</Eyebrow>
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {t.visit.title}
      </h2>
      <p className="text-lg text-slate-600 mb-12">{t.visit.subtitle}</p>
      <div className="grid md:grid-cols-3 gap-5 mb-10">
        {t.visit.goals.map((g, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white p-7 border border-salus-200/60 hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-salus-400 to-salus-700 text-white grid place-items-center font-bold text-lg mb-5">
              {i + 1}
            </div>
            <h3 className="text-xl font-semibold mb-2">{g.title}</h3>
            <p className="text-slate-600 leading-relaxed">{g.body}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border-2 border-salus-200 bg-salus-50/50 p-6 sm:p-7">
        <p className="text-base sm:text-lg leading-relaxed text-deep">
          <span className="font-bold text-salus-700">→</span> {t.visit.highlight}
        </p>
      </div>
    </Section>
  );
}

function Growth({ t }: { t: Translation }) {
  return (
    <Section id="growth" bg="deep">
      <Eyebrow dark>{t.growth.eyebrow}</Eyebrow>
      <h2 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4 leading-tight">
        {t.growth.title}
      </h2>
      <p className="text-lg sm:text-xl text-slate-300 mb-10">{t.growth.subtitle}</p>
      <p className="text-lg text-slate-200 leading-relaxed max-w-3xl mb-12">
        {t.growth.body}
      </p>
      <blockquote className="border-l-4 border-salus-400 pl-6 py-2 text-xl sm:text-2xl font-medium text-white max-w-3xl leading-snug">
        “{t.growth.quote}”
      </blockquote>
    </Section>
  );
}

function Together({ t }: { t: Translation }) {
  return (
    <Section id="together" bg="mist">
      <Eyebrow>{t.together.eyebrow}</Eyebrow>
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {t.together.title}
      </h2>
      <p className="text-lg text-slate-600 mb-12">{t.together.subtitle}</p>
      <div className="grid md:grid-cols-3 gap-5 mb-16">
        {t.together.pillars.map((p, i) => (
          <div key={i} className="rounded-2xl bg-white p-7 border border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-salus-600 mb-3">
              0{i + 1}
            </div>
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-slate-600 leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
      <div className="text-center pt-4">
        <p className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-salus-600 to-salus-900 bg-clip-text text-transparent">
          {t.together.closing}
        </p>
      </div>
    </Section>
  );
}

function Footer({ t }: { t: Translation }) {
  return (
    <footer className="bg-deep text-slate-400 px-6 py-10 text-center text-sm">
      {t.footer}
    </footer>
  );
}
