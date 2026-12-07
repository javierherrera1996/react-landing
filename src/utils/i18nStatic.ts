/**
 * Idiomas en un sitio estático (GitHub Pages).
 *
 * El enrutado i18n de Next.js no funciona con `output: 'export'`, así que
 * el español vive en la raíz (/, /academia, ...) y el inglés bajo /en
 * (/en, /en/academia, ...), con páginas en src/pages/en que reutilizan las
 * mismas páginas con otro idioma.
 */
import type { GetStaticProps } from 'next';

export type SiteLocale = 'es' | 'en';

const EN_PREFIX = /^\/en(?=\/|#|\?|$)/;

export const localeFromPath = (path: string): SiteLocale => (EN_PREFIX.test(path) ? 'en' : 'es');

/** Quita el prefijo /en de una ruta: '/en/academia' -> '/academia', '/en' -> '/'. */
export const stripLocale = (path: string): string => {
  const stripped = path.replace(EN_PREFIX, '');
  if (stripped === '') return '/';
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
};

/** Ruta en el idioma pedido: ('/#skills', 'en') -> '/en#skills', ('/academia', 'en') -> '/en/academia'. */
export const withLocale = (path: string, locale: SiteLocale): string => {
  const base = stripLocale(path);
  if (locale === 'es') return base;
  if (base === '/') return '/en';
  if (base.startsWith('/#') || base.startsWith('/?')) return `/en${base.slice(1)}`;
  return `/en${base}`;
};

export const getLocaleStaticProps =
  (locale: SiteLocale): GetStaticProps =>
  async () => ({
    props: {
      locale,
      messages: (await import(`../../public/locales/${locale}/common.json`)).default,
    },
  });
