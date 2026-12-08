import React, {useRef} from 'react';
import type {HomeContent} from '../../data/home';
import AsciiPortrait from './AsciiPortrait';

const PHOTO = '/images/perfil.jpeg';

/**
 * Inicio (tema Dusk): cielo de atardecer, titular oscuro a la izquierda y, a la derecha,
 * una tarjeta de vidrio con el retrato (con la linterna de caracteres) y las cifras.
 */
const HomeHero: React.FC<{content: HomeContent['hero']}> = ({content}) => {
  const portraitRef = useRef<HTMLDivElement>(null);

  return (
    <section id="top" className="d-sky relative">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pb-24 pt-32 sm:px-8 lg:grid-cols-[minmax(0,1fr)_500px] lg:gap-16 lg:pb-36 lg:pt-40">
        <div className="flex max-w-[580px] flex-col gap-6">
          <h1 className="d-h1 text-dusk-ink">
            {content.titleStart} {content.titleAccent}
          </h1>
          <p className="max-w-[470px] text-[19px] leading-[1.45] text-dusk-ink-soft sm:text-[21px]">{content.lead}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#contacto" className="d-btn d-btn--lg d-btn--accent">
              {content.primaryCta}
            </a>
            <a href="#agente" className="d-btn d-btn--lg d-btn--ink">
              {content.secondaryCta}
            </a>
          </div>
          <p className="text-[15px] text-dusk-ink-soft">{content.badgeSub}</p>
        </div>

        <div className="d-glass flex flex-col gap-5 p-5 text-dusk-text sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-display text-[19px] font-medium tracking-[-0.01em]">Javier Herrera</p>
              <p className="text-[14px] text-dusk-muted">{content.badgeTitle}</p>
            </div>
            <span className="d-pill">
              <span className="d-dot" aria-hidden="true" />
              {content.eyebrow}
            </span>
          </div>

          <div ref={portraitRef} className="d-portrait aspect-[16/9]">
            <img src={PHOTO} alt={content.photoAlt} width={460} height={460} />
            <AsciiPortrait boxRef={portraitRef} src={PHOTO} />
          </div>

          <dl className="flex flex-col">
            {content.stats.map(s => (
              <div key={s.value} className="flex items-center justify-between gap-4 border-t border-dusk-line py-3">
                <dt className="text-[15px] text-dusk-muted">{s.label}</dt>
                <dd className="d-num whitespace-nowrap text-[20px] text-dusk-text">{s.value}</dd>
              </div>
            ))}
          </dl>

          <p className="hidden items-center gap-3 rounded-xl bg-[oklch(0.8_0.11_62/0.08)] px-4 py-3 text-[14px] text-dusk-muted shadow-[inset_0_0_0_1px_oklch(0.8_0.11_62/0.3)] lg:flex">
            <span className="d-dot d-dot--warm" aria-hidden="true" />
            {content.hint}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
