import React from 'react';

/**
 * Cierre de página (tema Dusk): foto del Valle del Cocora al atardecer a todo el ancho,
 * con una tarjeta de vidrio a la izquierda. Foto de Andrés Gómez en Unsplash (licencia Unsplash).
 */
const PhotoCta: React.FC<{id?: string; title: string; lead: string; children: React.ReactNode}> = ({
  id,
  title,
  lead,
  children,
}) => (
  <section id={id} className="scroll-mt-24 pt-24 lg:pt-36">
    <div className="d-photo-band">
      <div className="mx-auto max-w-[1200px] px-6 py-28 sm:px-8 lg:py-44">
        <div className="d-glass flex max-w-[580px] flex-col gap-5 p-7 sm:p-10">
          <h2 className="d-h2">{title}</h2>
          <p className="text-[18px] leading-relaxed text-dusk-muted">{lead}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">{children}</div>
        </div>
      </div>
    </div>
  </section>
);

export default PhotoCta;
