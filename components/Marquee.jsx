'use client';

import { useLang } from './LanguageProvider';

// Logo / trust marquee — uses CEFR & exam names as recognizable badges.
const items = ['IELTS', 'TOEFL', 'CEFR A1–C2', 'Cambridge', 'Business English', 'OET', 'TOEIC', 'Duolingo English Test'];

export default function Marquee() {
  const { t } = useLang();
  return (
    <section className="border-y border-white/5 bg-night-2 py-10">
      <p className="container-px mb-6 text-center text-sm font-semibold uppercase tracking-widest text-slate-500">
        {t.trust.title}
      </p>
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-14 pe-14">
          {[...items, ...items].map((it, i) => (
            <span key={i} className="whitespace-nowrap font-display text-xl font-bold text-white/25">
              {it}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
