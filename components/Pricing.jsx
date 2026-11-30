'use client';

import { Check, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useLang } from './LanguageProvider';

export default function Pricing() {
  const { t } = useLang();
  return (
    <section id="pricing" className="section bg-night">
      <div className="container-px">
        <SectionHeading tag={t.pricing.tag} title={t.pricing.title} subtitle={t.pricing.subtitle} />

        <div className="mt-14 grid gap-7 md:grid-cols-3 lg:gap-6">
          {t.pricing.plans.map((p, i) => {
            const popular = i === 1;
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-8 transition-transform duration-300 ${
                    popular
                      ? 'bg-gradient-to-b from-surface-2 to-surface text-white shadow-glow ring-1 ring-parrot-green/40 lg:-translate-y-4 lg:scale-105'
                      : 'card text-white hover:-translate-y-1 hover:ring-white/20'
                  }`}
                >
                  {popular && (
                    <span className="absolute -top-3 start-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-parrot-green px-4 py-1 text-xs font-bold text-white rtl:translate-x-1/2">
                      <Star className="h-3.5 w-3.5 fill-white" />
                      {t.pricing.popular}
                    </span>
                  )}

                  <h3 className="font-display text-xl font-bold text-white">
                    {p.name}
                  </h3>
                  <p className={`mt-1.5 text-sm ${popular ? 'text-white/70' : 'text-slate-400'}`}>
                    {p.desc}
                  </p>

                  <div className="mt-6 flex items-end gap-1.5">
                    <span className="font-display text-5xl font-extrabold text-white">{p.price}</span>
                    <span className={`mb-1.5 text-sm ${popular ? 'text-white/60' : 'text-slate-400'}`}>
                      {t.pricing.perMonth}
                    </span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3.5">
                    {p.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                            popular ? 'bg-parrot-green' : 'bg-parrot-green/15'
                          }`}
                        >
                          <Check className={`h-3.5 w-3.5 ${popular ? 'text-white' : 'text-parrot-green'}`} />
                        </span>
                        <span className={popular ? 'text-white/85' : 'text-slate-300'}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-8 ${popular ? 'btn-green' : 'btn-outline'} w-full`}
                  >
                    {t.pricing.choose}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
