'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import { useLang } from './LanguageProvider';
import { courses } from '@/data/courses';

export default function Contact() {
  const { t, lang } = useLang();
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    e.target.reset();
  };

  return (
    <section id="contact" className="section bg-night">
      <div className="container-px">
        {/* CTA banner */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-parrot-red px-8 py-12 text-center shadow-soft sm:px-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-parrot-red-dark/40" />
            <div className="relative">
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{t.cta.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{t.cta.subtitle}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href="#contact-form" className="btn bg-white px-7 py-3.5 text-base text-parrot-red hover:-translate-y-0.5">
                  {t.cta.button}
                </a>
                <a href="tel:+201000000000" className="btn-ghost px-6 py-3.5 text-base">
                  {t.cta.secondary}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Contact grid */}
        <div id="contact-form" className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">{t.contact.tag}</span>
            <h3 className="heading mt-4 text-3xl">{t.contact.title}</h3>
            <p className="mt-3 text-lg text-slate-400">{t.contact.subtitle}</p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-parrot-red/15 text-parrot-red ring-1 ring-parrot-red/20">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="font-semibold text-slate-200" dir="ltr">+20 100 000 0000</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-parrot-green/15 text-parrot-green ring-1 ring-parrot-green/20">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="font-semibold text-slate-200">hello@parrot-english.com</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/20">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="font-semibold text-slate-200">
                  {lang === 'ar' ? 'القاهرة، مصر — وأونلاين حول العالم' : 'Cairo, Egypt — & online worldwide'}
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="card p-7 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t.contact.name} name="name" required />
                <Field label={t.contact.phone} name="phone" type="tel" required />
              </div>
              <div className="mt-4">
                <Field label={t.contact.email} name="email" type="email" required />
              </div>
              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-semibold text-slate-200">{t.contact.course}</label>
                <select
                  name="course"
                  className="w-full rounded-xl border border-white/10 bg-night-2 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-parrot-green"
                  defaultValue=""
                >
                  <option value="" disabled>{t.contact.selectCourse}</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.slug}>{c[lang].name}</option>
                  ))}
                </select>
              </div>
              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-semibold text-slate-200">{t.contact.message}</label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full resize-none rounded-xl border border-white/10 bg-night-2 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-parrot-green"
                />
              </div>

              <button type="submit" className={`mt-6 w-full ${sent ? 'btn-green' : 'btn-primary'}`}>
                {sent ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    {lang === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent successfully!'}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    {t.contact.send}
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', required }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-200">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-night-2 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-parrot-green"
      />
    </div>
  );
}
