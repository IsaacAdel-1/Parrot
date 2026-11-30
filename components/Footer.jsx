'use client';

import { Facebook, Instagram, Youtube, Linkedin, Send } from 'lucide-react';
import Logo from './Logo';
import { useLang } from './LanguageProvider';

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;

  const explore = [
    { href: '#courses', label: f.links.courses },
    { href: '#levels', label: f.links.levels },
    { href: '#pricing', label: f.links.pricing },
    { href: '#reviews', label: f.links.reviews },
  ];
  const support = [
    { href: '#faq', label: f.links.faq },
    { href: '#contact', label: f.links.contact },
    { href: '#', label: f.links.privacy },
    { href: '#', label: f.links.terms },
  ];
  const socials = [Facebook, Instagram, Youtube, Linkedin];

  return (
    <footer className="border-t border-white/10 bg-night-2 text-white/80">
      <div className="container-px py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo mark={40} dark />
            <p className="mt-5 max-w-sm leading-relaxed text-white/65">{f.about}</p>
            <div className="mt-6 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-parrot-green"
                  aria-label="social"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-white">{f.explore}</h4>
            <ul className="mt-4 space-y-3">
              {explore.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-white/65 transition-colors hover:text-parrot-green">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-white">{f.support}</h4>
            <ul className="mt-4 space-y-3">
              {support.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-white/65 transition-colors hover:text-parrot-green">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="font-display font-bold text-white">{f.newsletter}</h4>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={f.emailPlaceholder}
                className="w-full rounded-full bg-white/10 px-5 py-3 text-white placeholder-white/40 outline-none ring-1 ring-white/10 focus:ring-parrot-green"
              />
              <button className="btn-green shrink-0 px-5" aria-label={f.subscribe}>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/50">
          © {new Date().getFullYear()} PARROT — Good English. {f.rights}
        </div>
      </div>
    </footer>
  );
}
