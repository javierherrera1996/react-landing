import React from 'react';
import Link from 'next/link';
import type {HomeContent} from '../../data/home';
import {CALENDLY_URL, CONTACT_EMAIL} from '../../data/home';
import PhotoCta from '../dusk/PhotoCta';

/** Secciones del inicio con el tema Dusk (ver src/styles/globals.css, clases d-*). */

const Section: React.FC<{id: string; title: string; children: React.ReactNode; lead?: string}> = ({
  id,
  title,
  lead,
  children,
}) => (
  <section id={id} className="scroll-mt-24">
    <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pt-24 sm:px-8 lg:pt-36">
      <div className="flex max-w-[720px] flex-col gap-4">
        <h2 className="d-h2">{title}</h2>
        {lead && <p className="d-lead">{lead}</p>}
      </div>
      {children}
    </div>
  </section>
);

export const Highlights: React.FC<{content: HomeContent['highlights']}> = ({content}) => (
  <Section id="destacado" title={content.title}>
    <div className="d-card overflow-hidden">
      <div className="grid gap-px bg-[oklch(1_0_0/0.07)] sm:grid-cols-2 lg:grid-cols-4">
        {content.items.map(item => (
          <div key={item.value} className="flex flex-col gap-3 bg-dusk-surface p-7 lg:p-8">
            <span className={`d-num text-[52px] leading-none ${item.accent ? 'text-dusk-accent' : 'text-dusk-text'}`}>
              {item.value}
            </span>
            <span className="text-[15px] leading-normal text-dusk-muted">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

export const Services: React.FC<{content: HomeContent['services']; servicesHref: string}> = ({
  content,
  servicesHref,
}) => (
  <Section id="servicios" title={content.title}>
    <div className="d-paper flex flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {content.items.map(s => (
          <article key={s.tag} className="d-paper-card flex min-h-[200px] flex-col gap-3 p-6">
            <span
              className={`text-[13px] font-semibold ${
                s.tone === 'accent' ? 'text-dusk-accent-deep' : 'text-dusk-warm-deep'
              }`}>
              {s.tag}
            </span>
            <h3 className="text-[20px]">{s.title}</h3>
            <p className="text-[15px] leading-relaxed text-dusk-ink-soft">{s.text}</p>
          </article>
        ))}
      </div>
      <Link
        href={servicesHref}
        className="self-start px-2 text-[15px] font-semibold text-dusk-accent-deep hover:text-dusk-ink">
        {content.more} →
      </Link>
    </div>
  </Section>
);

export const Projects: React.FC<{content: HomeContent['projects']}> = ({content}) => (
  <Section id="proyectos" title={content.title} lead={content.lead}>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {content.items.map(p => (
        <article key={p.title} className="d-card d-card--lift flex flex-col gap-4 p-7">
          <span className="text-[13px] font-medium text-dusk-faint">{p.context}</span>
          <h3 className="text-[21px] leading-snug">{p.title}</h3>
          <p className="text-[15px] leading-relaxed text-dusk-muted">{p.text}</p>
          {p.results && (
            <ul className="flex flex-wrap gap-2">
              {p.results.map(r => (
                <li
                  key={r}
                  className="rounded-full bg-[oklch(0.77_0.1_274/0.12)] px-3 py-1 text-[13px] font-medium text-dusk-accent">
                  {r}
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Tecnologías">
            {p.stack.map(t => (
              <li key={t} className="d-chip">
                {t}
              </li>
            ))}
          </ul>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="d-link self-start text-[14px]">
              {p.link.label} →
            </a>
          )}
        </article>
      ))}
    </div>
  </Section>
);

export const Journey: React.FC<{content: HomeContent['journey']}> = ({content}) => (
  <Section id="trayectoria" title={content.title} lead={content.lead}>
    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <ol className="d-card flex flex-col px-6 sm:px-8">
        {content.roles.map(r => (
          <li
            key={r.org}
            className="grid gap-2 border-t border-dusk-line py-6 first:border-t-0 sm:grid-cols-[150px_1fr] sm:gap-8">
            <span className="d-num text-[14px] leading-7 text-dusk-faint">{r.period}</span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-[19px]">{r.org}</h3>
              <p className="text-[15px] text-dusk-accent">{r.role}</p>
              <p className="text-[15px] leading-relaxed text-dusk-muted">{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="d-card flex flex-col gap-5 self-start p-6 sm:p-8">
        <h3 className="text-[19px]">{content.studiesTitle}</h3>
        <ul className="flex flex-col gap-3">
          {content.studies.map(s => (
            <li key={s} className="flex gap-3 text-[15px] leading-snug text-dusk-muted">
              <span aria-hidden="true" className="d-dot d-dot--warm mt-[7px]" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export const ContactCta: React.FC<{content: HomeContent['contact']}> = ({content}) => (
  <PhotoCta id="contacto" title={content.title} lead={content.lead}>
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn--lg d-btn--accent">
      {content.cta}
    </a>
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="inline-flex min-h-[44px] items-center text-[15px] text-dusk-muted hover:text-dusk-text">
      {CONTACT_EMAIL}
    </a>
  </PhotoCta>
);
