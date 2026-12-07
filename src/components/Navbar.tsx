import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { localeFromPath, withLocale } from '../utils/i18nStatic';

/** Menú flotante de vidrio (diseño "L · Red neuronal"), igual en todas las páginas. */

const LABELS = {
  es: {
    services: 'Servicios',
    projects: 'Proyectos',
    journey: 'Trayectoria',
    academy: 'Academia',
    book: 'Reservar sesión',
    nav: 'Principal',
    open: 'Abrir menú',
    close: 'Cerrar menú',
    lang: 'Read in English',
  },
  en: {
    services: 'Services',
    projects: 'Projects',
    journey: 'Experience',
    academy: 'Academy',
    book: 'Book a session',
    nav: 'Main',
    open: 'Open menu',
    close: 'Close menu',
    lang: 'Ver en español',
  },
} as const;

const Logo: React.FC = () => (
  <span aria-hidden="true" className="relative h-7 w-7 shrink-0">
    <span className="absolute left-0.5 top-3 h-1.5 w-1.5 rounded-full bg-[#64D2FF]" />
    <span className="absolute left-[18px] top-[3px] h-1.5 w-1.5 rounded-full bg-[#BF5AF2]" />
    <span className="absolute left-[19px] top-5 h-1.5 w-1.5 rounded-full bg-[#F5F5F7]" />
  </span>
);

const Navbar: React.FC = () => {
  const router = useRouter();
  const locale = localeFromPath(router.asPath);
  const other = locale === 'es' ? 'en' : 'es';
  const t = LABELS[locale];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on('routeChangeStart', close);
    return () => router.events.off('routeChangeStart', close);
  }, [router.events]);

  const links = [
    { label: t.services, href: withLocale('/#servicios', locale) },
    { label: t.projects, href: withLocale('/#proyectos', locale) },
    { label: t.journey, href: withLocale('/#trayectoria', locale) },
    { label: t.academy, href: withLocale('/academia', locale) },
  ];
  const langSwitch = (
    <Link
      href={withLocale(router.asPath, other)}
      scroll={false}
      aria-label={t.lang}
      className="inline-flex min-h-[44px] items-center font-mono text-xs text-[#C3C8D4] hover:text-white"
    >
      <span className={locale === 'es' ? 'text-white' : ''}>ES</span>
      <span className="px-1.5 text-white/30">·</span>
      <span className={locale === 'en' ? 'text-white' : ''}>EN</span>
    </Link>
  );

  return (
    <div className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <header className="l-glass mx-auto max-w-[1160px] rounded-[28px] py-2 pl-5 pr-2">
        <div className="flex items-center justify-between gap-6">
          <Link href={withLocale('/', locale)} className="flex items-center gap-3 text-[15px] font-semibold text-[#F5F5F7]">
            <Logo />
            Javier Herrera
          </Link>

          <nav aria-label={t.nav} className="hidden items-center gap-6 text-sm lg:flex">
            {links.map(l => (
              <Link key={l.href} href={l.href} className="text-[#C3C8D4] transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
            {langSwitch}
            <Link href={withLocale('/#contacto', locale)} className="l-btn l-btn--primary l-btn--sm">
              {t.book}
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#F5F5F7] hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t.close : t.open}
            onClick={() => setOpen(v => !v)}
          >
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-px w-5 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>

        {open && (
          <nav id="menu-movil" aria-label={t.nav} className="flex flex-col gap-1 pb-3 pr-3 pt-3 lg:hidden">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center text-[15px] text-[#C3C8D4] hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {langSwitch}
              <Link href={withLocale('/#contacto', locale)} onClick={() => setOpen(false)} className="l-btn l-btn--primary l-btn--sm">
                {t.book}
              </Link>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};

export default Navbar;
