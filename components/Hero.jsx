'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Play, ArrowRight, ArrowLeft, GraduationCap, BadgeCheck, Users, Star } from 'lucide-react';
import { useLang } from './LanguageProvider';
import { ParrotMark } from './Logo';

export default function Hero() {
  const { t, lang } = useLang();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const stats = [
    { value: '12K+', label: t.hero.stat1, icon: Users },
    { value: '11', label: t.hero.stat2, icon: GraduationCap },
    { value: '97%', label: t.hero.stat3, icon: Star },
    { value: '50+', label: t.hero.stat4, icon: BadgeCheck },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-night pt-[72px]">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-parrot-red/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-40 h-[28rem] w-[28rem] rounded-full bg-parrot-green/20 blur-[120px]" />
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night-2" />

      <div className="container-px relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <Sparkles className="h-4 w-4" />
            {t.hero.badge}
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.title1}{' '}
            <span className="text-gradient">{t.hero.titleHighlight}</span>{' '}
            {t.hero.title2}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300/80">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary px-7 py-3.5 text-base">
              {t.hero.ctaPrimary}
              <Arrow className="h-5 w-5" />
            </a>
            <a href="#courses" className="btn-outline px-6 py-3.5 text-base">
              <Play className="h-4 w-4 fill-parrot-green text-parrot-green" />
              {t.hero.ctaSecondary}
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid max-w-xl grid-cols-2 gap-5 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-extrabold text-white">{s.value}</div>
                <div className="mt-1 text-xs font-medium leading-tight text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-square">
            {/* Big rounded photo */}
            <div className="absolute inset-4 overflow-hidden rounded-[2.5rem] shadow-soft ring-8 ring-white">
              <Image
                src="/hero/student.jpg"
                alt="Happy student learning English"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Parrot mark badge */}
            <motion.div
              className="absolute -top-2 left-2 grid h-24 w-24 place-items-center rounded-3xl bg-white shadow-soft animate-float"
            >
              <ParrotMark size={62} />
            </motion.div>

            {/* Floating card: speaking club */}
            <motion.div
              className="absolute -bottom-4 left-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-parrot-green/15 text-parrot-green-dark">
                <Users className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-parrot-navy">{t.hero.floatA}</span>
            </motion.div>

            {/* Floating card: certified */}
            <motion.div
              className="absolute -right-2 top-1/3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-parrot-red/15 text-parrot-red">
                <BadgeCheck className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-parrot-navy">{t.hero.floatB}</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
