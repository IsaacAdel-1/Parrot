'use client';

import Reveal from './Reveal';

export default function SectionHeading({ tag, title, subtitle, center = true }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {tag && <span className="eyebrow">{tag}</span>}
      <h2 className="heading mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}
