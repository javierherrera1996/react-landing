import React from 'react';
import Link from 'next/link';
import {useRouter} from 'next/router';
import {localeFromPath, withLocale} from '../utils/i18nStatic';
import {CV_URL, GITHUB_URL, LINKEDIN_URL, homeContent} from '../data/home';

/** Pie del tema Dusk: logo, enlaces y derechos, igual en todas las páginas. */
const Footer: React.FC = () => {
  const router = useRouter();
  const locale = localeFromPath(router.asPath);

  return (
    <footer className="d-page border-t border-dusk-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 text-[14px] sm:px-8 md:flex-row md:items-center md:justify-between">
        <Link
          href={withLocale('/', locale)}
          className="flex items-center gap-2.5 font-display text-[18px] font-medium text-dusk-text">
          <span aria-hidden="true" className="d-orb" />
          Javier Herrera
        </Link>
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-dusk-muted">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-dusk-text">
            LinkedIn
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-dusk-text">
            GitHub
          </a>
          <a href={CV_URL[locale]} target="_blank" rel="noopener noreferrer" className="hover:text-dusk-text">
            CV (PDF)
          </a>
        </div>
        <span className="text-dusk-faint">
          © {new Date().getFullYear()} Javier Herrera · {homeContent[locale].footer.tagline}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
