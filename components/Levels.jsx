'use client';

import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useLang } from './LanguageProvider';

const colors = ['#43B649', '#22A7C4', '#2563EB', '#7C3AED', '#E2231A', '#232B3E'];

export default function Levels() {
  const { t } = useLang();
  return (
    <section id="levels" className="section relative overflow-hidden bg-night-2">
      <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-parrot-green/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-parrot-red/20 blur-[120px]" />

      <div className="container-px relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-parrot-green">
            {t.levels.tag}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {t.levels.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">{t.levels.subtitle}</p>
        </Reveal>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute inset-x-0 top-7 hidden h-0.5 bg-gradient-to-r from-parrot-green via-blue-400 to-parrot-red lg:block" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {t.levels.items.map((lv, i) => (
              <Reveal key={lv.code} delay={i * 0.07}>
                <div className="relative text-center">
                  <span
                    className="mx-auto grid h-14 w-14 place-items-center rounded-2xl font-display text-lg font-extrabold text-white shadow-lg ring-4 ring-night-2"
                    style={{ backgroundColor: colors[i] }}
                  >
                    {lv.code}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-white">{lv.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{lv.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
