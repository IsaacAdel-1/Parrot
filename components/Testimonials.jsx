'use client';

import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useLang } from './LanguageProvider';

const avatars = ['/avatars/1.jpg', '/avatars/2.jpg', '/avatars/3.jpg', '/avatars/4.jpg'];

export default function Testimonials() {
  const { t } = useLang();
  return (
    <section id="reviews" className="section bg-night-2">
      <div className="container-px">
        <SectionHeading tag={t.testimonials.tag} title={t.testimonials.title} subtitle={t.testimonials.subtitle} />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.testimonials.items.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="card flex h-full flex-col p-6">
                <Quote className="h-8 w-8 text-parrot-green/30" />
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 leading-relaxed text-slate-300">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-parrot-green/30">
                    <Image src={avatars[i]} alt={r.name} fill sizes="44px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-bold text-white">{r.name}</span>
                    <span className="block text-xs text-slate-400">{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
