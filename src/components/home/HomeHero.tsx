import React, { useRef } from 'react';
import type { HomeContent } from '../../data/home';
import NetworkCanvas from './NetworkCanvas';

/** Inicio: titular, botones y la foto como nodo central de la red animada. */
const HomeHero: React.FC<{ content: HomeContent['hero'] }> = ({ content }) => {
  const areaRef = useRef<HTMLElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);

  return (
    <section id="top" ref={areaRef} className="l-hero relative overflow-hidden">
      <NetworkCanvas areaRef={areaRef} hubRef={hubRef} />
      <div aria-hidden="true" className="l-hero__veil pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-24 pt-36 sm:px-8 lg:pb-32 lg:pt-48">
        <div className="flex min-w-0 flex-[999_1_540px] flex-col gap-7">
          <p className="l-eyebrow text-[#9FB4D8]">{content.eyebrow}</p>
          <h1 className="text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[76px] lg:leading-[1.02]">
            {content.titleStart} <span className="l-grad-text">{content.titleAccent}</span>
          </h1>
          <p className="max-w-[560px] text-lg font-light leading-relaxed text-[#B4BACA] sm:text-[19px]">{content.lead}</p>
          <div className="flex flex-wrap gap-3.5 pt-1">
            <a href="#contacto" className="l-btn l-btn--primary">
              {content.primaryCta}
            </a>
            <a href="#agente" className="l-btn l-btn--ghost">
              {content.secondaryCta}
            </a>
          </div>
          <p className="hidden font-mono text-xs text-[#7F8AA3] lg:block">{content.hint}</p>
        </div>

        {/* La foto: el nodo al que llegan las señales */}
        <div className="flex flex-[1_1_300px] flex-col items-center gap-5">
          <div ref={hubRef} className="l-hub relative h-[240px] w-[240px] rounded-full sm:h-[300px] sm:w-[300px]">
            <div aria-hidden="true" className="l-hub__ring absolute -inset-3.5 rounded-full" />
            <img
              src="/images/perfil.jpeg"
              alt={content.photoAlt}
              width={300}
              height={300}
              className="l-hub__photo relative block h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="l-glass flex flex-col items-center gap-1 rounded-[18px] px-5 py-3 text-center">
            <span className="text-base font-semibold">{content.badgeTitle}</span>
            <span className="text-[13px] text-[#A3AABB]">{content.badgeSub}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
