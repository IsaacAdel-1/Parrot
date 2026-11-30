'use client';

import { Users2, Award, Laptop, MessagesSquare, LineChart, Repeat } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useLang } from './LanguageProvider';

const icons = [Users2, Award, Laptop, MessagesSquare, LineChart, Repeat];
const tints = [
  'bg-parrot-red/15 text-parrot-red ring-1 ring-parrot-red/20',
  'bg-parrot-green/15 text-parrot-green ring-1 ring-parrot-green/20',
  'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/20',
  'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/20',
  'bg-violet-500/15 text-violet-400 ring-1 ring-violet-500/20',
  'bg-teal-500/15 text-teal-400 ring-1 ring-teal-500/20',
];

export default function Features() {
  const { t } = useLang();
  return (
    <section id="why" className="section bg-night-2">
      <div className="container-px">
        <SectionHeading tag={t.features.tag} title={t.features.title} subtitle={t.features.subtitle} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className="card group h-full p-7 transition-all duration-300 hover:-translate-y-1.5 hover:ring-white/20 hover:shadow-soft">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${tints[i]} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{f.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate-400">{f.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
