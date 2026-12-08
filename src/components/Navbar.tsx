import React, {useEffect, useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/router';
import {localeFromPath, withLocale} from '../utils/i18nStatic';

/** Menú del tema Dusk, igual en todas las páginas. */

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

/** Esfera de color del logo, como la del tema Dusk. */
const Logo: React.FC = () => <span aria-hidden="true" className="d-orb" />;

const Navbar: React.FC = () => {
  const router = useRouter();
  const locale = localeFromPath(router.asPath);
  const other = locale === 'es' ? 'en' : 'es';
  const t = LABELS[locale];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on('routeChangeStart', close);
    return () => router.events.off('routeChangeStart', close);
  }, [router.events]);

  // Arriba de cada página hay cielo claro: el menú va transparente con texto oscuro.
  // Al bajar se vuelve una barra oscura con texto claro.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;
  const links = [
    {label: t.services, href: withLocale('/#servicios', locale)},
    {label: t.projects, href: withLocale('/#proyectos', locale)},
    {label: t.journey, href: withLocale('/#trayectoria', locale)},
    {label: t.academy, href: withLocale('/academia', locale)},
  ];
  const linkClass = `transition-opacity ${
    solid ? 'text-dusk-muted hover:text-dusk-text' : 'text-dusk-ink opacity-75 hover:opacity-100'
  }`;
  const langSwitch = (
    <Link
      href={withLocale(router.asPath, other)}
      scroll={false}
      aria-label={t.lang}
      className={`inline-flex min-h-[44px] items-center text-[13px] font-semibold ${
        solid ? 'text-dusk-faint' : 'text-dusk-ink-soft'
      }`}>
      <span className={locale === 'es' ? (solid ? 'text-dusk-text' : 'text-dusk-ink') : ''}>ES</span>
      <span className="px-1.5 opacity-40">·</span>
      <span className={locale === 'en' ? (solid ? 'text-dusk-text' : 'text-dusk-ink') : ''}>EN</span>
    </Link>
  );

  return (
    <div className={`d-nav fixed inset-x-0 top-0 z-50 ${solid ? 'd-nav--solid text-dusk-text' : 'text-dusk-ink'}`}>
      <header className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link
            href={withLocale('/', locale)}
            className="flex items-center gap-2.5 font-display text-[19px] font-medium tracking-[-0.01em]">
            <Logo />
            Javier Herrera
          </Link>

          <nav
            aria-label={t.nav}
            className="hidden flex-1 items-center justify-center gap-9 text-[15px] font-medium lg:flex">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            {langSwitch}
            <Link href={withLocale('/#contacto', locale)} className="d-btn d-btn--accent">
              {t.book}
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t.close : t.open}
            onClick={() => setOpen(v => !v)}>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-5 bg-current transition-opacity ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>

        {open && (
          <nav id="menu-movil" aria-label={t.nav} className="flex flex-col gap-1 pb-5 lg:hidden">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center text-[16px] text-dusk-muted hover:text-dusk-text">
                {l.label}
              </Link>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
              {langSwitch}
              <Link
                href={withLocale('/#contacto', locale)}
                onClick={() => setOpen(false)}
                className="d-btn d-btn--accent">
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
