'use client';

import { ClipboardCheck, CalendarClock, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useLang } from './LanguageProvider';

const icons = [ClipboardCheck, CalendarClock, Rocket];

export default function HowItWorks() {
  const { t } = useLang();
  return (
    <section id="how" className="section bg-night">
      <div className="container-px">
        <SectionHeading tag={t.how.tag} title={t.how.title} subtitle={t.how.subtitle} />

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {t.how.items.map((step, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="card relative h-full p-8 text-center">
                  <span className="absolute -top-4 start-1/2 -translate-x-1/2 rounded-full bg-parrot-red px-4 py-1 font-display text-sm font-extrabold text-white rtl:translate-x-1/2">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mx-auto mt-3 grid h-16 w-16 place-items-center rounded-2xl bg-parrot-green/15 text-parrot-green ring-1 ring-parrot-green/20">
                    <Icon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate-400">{step.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
