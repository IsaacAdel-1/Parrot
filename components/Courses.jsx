'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, ArrowLeft, Signal } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useLang } from './LanguageProvider';
import { courses, categories } from '@/data/courses';

export default function Courses() {
  const { t, lang } = useLang();
  const [active, setActive] = useState('all');
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const filtered = active === 'all' ? courses : courses.filter((c) => c.category === active);

  return (
    <section id="courses" className="relative section bg-night">
      <div className="pointer-events-none absolute inset-0 aurora opacity-60" />
      <div className="container-px relative">
        <SectionHeading tag={t.courses.tag} title={t.courses.title} subtitle={t.courses.subtitle} />

        {/* Filters */}
        <div className="no-scrollbar mt-10 flex flex-wrap justify-center gap-2.5 overflow-x-auto">
          {Object.entries(categories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                active === key
                  ? 'bg-parrot-green text-white shadow-glow'
                  : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {label[lang]}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((c, i) => (
              <motion.article
                key={c.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: (i % 4) * 0.04 }}
                className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:ring-white/20 hover:shadow-soft"
              >
                {/* Image / logo area */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c[lang].name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: c.accent }}
                  >
                    <Signal className="h-3 w-3" />
                    {c.level}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold leading-snug text-white">
                    {c[lang].name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {c[lang].tagline}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-xs font-medium text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4" style={{ color: c.accent }} />
                      {c.lessons} {t.courses.lessons}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4" style={{ color: c.accent }} />
                      {c.weeks} {t.courses.weeks}
                    </span>
                  </div>

                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold text-white transition-transform duration-300 hover:gap-3"
                    style={{ backgroundColor: c.accent }}
                  >
                    {t.courses.enroll}
                    <Arrow className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
