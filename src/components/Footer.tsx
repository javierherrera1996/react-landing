import React from 'react';
import { useRouter } from 'next/router';
import { localeFromPath } from '../utils/i18nStatic';
import { CV_URL, GITHUB_URL, LINKEDIN_URL, homeContent } from '../data/home';

const Footer: React.FC = () => {
  const router = useRouter();
  const locale = localeFromPath(router.asPath);

  return (
    <footer className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-white/[0.08] px-6 pb-10 pt-6 text-[13px] text-[#8C95A8] sm:px-8">
      <span>© {new Date().getFullYear()} Javier Herrera · {homeContent[locale].footer.tagline}</span>
      <div className="flex gap-6">
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-[#C3C8D4] hover:text-white">
          LinkedIn
        </a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-[#C3C8D4] hover:text-white">
          GitHub
        </a>
        <a href={CV_URL[locale]} target="_blank" rel="noopener noreferrer" className="text-[#C3C8D4] hover:text-white">
          CV (PDF)
        </a>
      </div>
    </footer>
  );
};

export default Footer;
