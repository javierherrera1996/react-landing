import React from 'react';

/**
 * Cabecera de las páginas internas (tema Dusk): franja de cielo con el título en tinta oscura.
 * El menú va transparente encima, así que el cielo debe quedar claro arriba.
 */
const PageHeader: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}> = ({eyebrow, title, lead, children, aside}) => (
  <section className="d-sky d-sky--short">
    <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 pb-24 pt-36 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:pb-32 lg:pt-44">
      <div className="flex max-w-[680px] flex-col gap-5">
        {eyebrow && <p className="text-[15px] font-semibold text-dusk-accent-deep">{eyebrow}</p>}
        <h1 className="d-h1 text-dusk-ink">{title}</h1>
        {lead && <p className="max-w-[560px] text-[19px] leading-[1.45] text-dusk-ink-soft sm:text-[21px]">{lead}</p>}
        {children && <div className="flex flex-wrap gap-3 pt-2">{children}</div>}
      </div>
      {aside}
    </div>
  </section>
);

export default PageHeader;
