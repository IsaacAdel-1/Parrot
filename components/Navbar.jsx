'use client';

import { useEffect, useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import Logo from './Logo';
import { useLang } from './LanguageProvider';

export default function Navbar() {
  const { t, toggle, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#courses', label: t.nav.courses },
    { href: '#levels', label: t.nav.levels },
    { href: '#why', label: t.nav.why },
    { href: '#how', label: t.nav.how },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-night/80 shadow-soft backdrop-blur-md ring-1 ring-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex h-[72px] items-center justify-between">
        <a href="#home" className="shrink-0">
          <Logo mark={40} />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-semibold text-slate-300 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggle}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-bold text-slate-200 transition-colors hover:border-parrot-green hover:text-parrot-green"
            aria-label="Switch language"
          >
            <Globe className="h-4 w-4" />
            {t.nav.langLabel}
          </button>

          <a href="#contact" className="btn-primary hidden sm:inline-flex">
            {t.nav.cta}
          </a>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/5 bg-night/95 px-5 pb-6 pt-2 shadow-soft backdrop-blur lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/5 py-3.5 font-semibold text-slate-200"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-5 w-full"
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}
