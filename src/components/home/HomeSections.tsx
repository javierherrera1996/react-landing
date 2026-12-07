import React from 'react';
import Link from 'next/link';
import type { HomeContent } from '../../data/home';
import { CALENDLY_URL, CONTACT_EMAIL } from '../../data/home';

const Section: React.FC<{ id: string; title: string; children: React.ReactNode; lead?: string }> = ({
  id,
  title,
  lead,
  children,
}) => (
  <section id={id} className="scroll-mt-28">
    <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pt-24 sm:px-8 lg:pt-32">
      <div className="flex max-w-[720px] flex-col gap-3.5">
        <h2 className="l-h2">{title}</h2>
        {lead && <p className="text-[17px] font-light leading-relaxed text-[#A3AABB]">{lead}</p>}
      </div>
      {children}
    </div>
  </section>
);

export const Highlights: React.FC<{ content: HomeContent['highlights'] }> = ({ content }) => (
  <Section id="destacado" title={content.title}>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
      {content.items.map(item => (
        <div key={item.value} className={`l-card flex flex-col gap-2.5 p-8 ${item.accent ? 'l-card--accent' : ''}`}>
          <span className={`text-[64px] font-semibold leading-none tracking-[-0.05em] ${item.accent ? 'l-grad-text' : ''}`}>
            {item.value}
          </span>
          <span className="text-[15px] leading-normal text-[#C3C8D4]">{item.text}</span>
        </div>
      ))}
    </div>
  </Section>
);

export const Services: React.FC<{ content: HomeContent['services']; servicesHref: string }> = ({
  content,
  servicesHref,
}) => (
  <Section id="servicios" title={content.title}>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
      {content.items.map(s => (
        <article key={s.tag} className="l-card l-card--lift flex min-h-[200px] flex-col gap-3 p-[30px]">
          <span className={`font-mono text-xs ${s.tone === 'cyan' ? 'text-[#64D2FF]' : 'text-[#BF5AF2]'}`}>{s.tag}</span>
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className="text-[15px] font-light leading-relaxed text-[#A3AABB]">{s.text}</p>
        </article>
      ))}
    </div>
    <Link href={servicesHref} className="self-start text-[15px] text-[#64D2FF] hover:text-white">
      {content.more} ›
    </Link>
  </Section>
);

export const Projects: React.FC<{ content: HomeContent['projects'] }> = ({ content }) => (
  <Section id="proyectos" title={content.title} lead={content.lead}>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {content.items.map(p => (
        <article key={p.title} className="l-card l-card--lift flex flex-col gap-4 p-7">
          <span className="font-mono text-xs text-[#9FB4D8]">{p.context}</span>
          <h3 className="text-xl font-semibold leading-snug">{p.title}</h3>
          <p className="text-[15px] font-light leading-relaxed text-[#A3AABB]">{p.text}</p>
          {p.results && (
            <ul className="flex flex-wrap gap-2">
              {p.results.map(r => (
                <li key={r} className="l-grad-text text-[15px] font-semibold">
                  {r}
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Tecnologías">
            {p.stack.map(t => (
              <li key={t} className="rounded-full border border-white/[0.12] px-2.5 py-1 font-mono text-[11px] text-[#C3C8D4]">
                {t}
              </li>
            ))}
          </ul>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="self-start text-sm text-[#64D2FF] hover:text-white">
              {p.link.label} ›
            </a>
          )}
        </article>
      ))}
    </div>
  </Section>
);

export const Journey: React.FC<{ content: HomeContent['journey'] }> = ({ content }) => (
  <Section id="trayectoria" title={content.title} lead={content.lead}>
    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <ol className="l-panel flex flex-col p-6 sm:p-8">
        {content.roles.map((r, i) => (
          <li
            key={r.org}
            className={`grid gap-2 py-6 sm:grid-cols-[170px_1fr] sm:gap-8 ${i > 0 ? 'border-t border-white/[0.08]' : 'pt-0'} last:pb-0`}
          >
            <span className="font-mono text-xs leading-6 text-[#9FB4D8]">{r.period}</span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-lg font-semibold">{r.org}</h3>
              <p className="text-sm text-[#D9A8FF]">{r.role}</p>
              <p className="text-[15px] font-light leading-relaxed text-[#A3AABB]">{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="l-panel flex flex-col gap-4 p-6 sm:p-8">
        <h3 className="l-eyebrow text-[#64D2FF]">{content.studiesTitle}</h3>
        <ul className="flex flex-col gap-3">
          {content.studies.map(s => (
            <li key={s} className="flex gap-3 text-[15px] leading-snug text-[#C3C8D4]">
              <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#BF5AF2]" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export const ContactCta: React.FC<{ content: HomeContent['contact'] }> = ({ content }) => (
  <section id="contacto" className="scroll-mt-28">
    <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-28 sm:px-8 lg:pt-40">
      <div className="l-cta relative flex flex-col items-center gap-5 overflow-hidden rounded-[40px] px-6 py-20 text-center sm:px-12 sm:py-24">
        <div aria-hidden="true" className="l-stars absolute inset-0" />
        <h2 className="relative max-w-[820px] text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[60px] lg:leading-[1.04]">
          {content.title}
        </h2>
        <p className="relative max-w-[560px] text-lg font-light leading-relaxed text-[#C3C8D4]">{content.lead}</p>
        <div className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-3.5 pt-2">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="l-btn l-btn--primary">
            {content.cta}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-[44px] items-center font-mono text-sm text-[#E6E9F0]">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  </section>
);
