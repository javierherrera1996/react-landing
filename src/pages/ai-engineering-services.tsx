import React from 'react';
import Layout from '../components/Layout';
import PageHeader from '../components/dusk/PageHeader';
import PhotoCta from '../components/dusk/PhotoCta';
import {getServicesPageSchema} from '../utils/structuredData';
import {useLocale} from 'next-intl';
import {PAGE_META} from '../utils/seoConstants';
import {getLocaleStaticProps} from '../utils/i18nStatic';
import {CALENDLY_URL, CONTACT_EMAIL} from '../data/home';

/** Servicios de AI Engineering, con el tema Dusk (mismas piezas que el inicio). */

const SERVICES = [
  {
    icon: 'fa-robot',
    title: 'Desarrollo de Agentes IA',
    description:
      'Creación de agentes inteligentes personalizados con LangChain y LangGraph para automatizar flujos de trabajo y mejorar la interacción con clientes.',
  },
  {
    icon: 'fa-database',
    title: 'Implementación RAG',
    description:
      'Retrieval Augmented Generation para obtener respuestas precisas basadas en documentos corporativos, bases de conocimiento y fuentes de datos específicas.',
  },
  {
    icon: 'fa-code',
    title: 'Prompt Engineering',
    description:
      'Diseño y optimización de prompts para LLMs, mejorando la calidad, consistencia y utilidad de las respuestas generadas por modelos como GPT-4 y Claude.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Análisis de Requerimientos',
    description:
      'Identificamos sus necesidades específicas, objetivos de negocio y casos de uso para la implementación de IA.',
  },
  {
    step: '02',
    title: 'Diseño de Arquitectura',
    description:
      'Creamos una arquitectura de solución personalizada seleccionando los modelos, herramientas y frameworks óptimos.',
  },
  {
    step: '03',
    title: 'Desarrollo e Implementación',
    description:
      'Construimos la solución con un enfoque iterativo, aplicando las mejores prácticas de ingeniería de software y IA.',
  },
  {
    step: '04',
    title: 'Pruebas y Optimización',
    description:
      'Evaluamos rigurosamente el rendimiento, precisión y seguridad de la solución, optimizando continuamente.',
  },
  {
    step: '05',
    title: 'Despliegue y Soporte',
    description:
      'Implementamos la solución en producción y proporcionamos soporte continuo para garantizar su correcto funcionamiento.',
  },
];

const FAQS = [
  {
    question: '¿Qué es un AI Engineer y cómo puede ayudar a mi negocio?',
    answer:
      'Un AI Engineer es un profesional especializado en diseñar, desarrollar e implementar soluciones basadas en Inteligencia Artificial. Puede ayudar a su negocio automatizando procesos, mejorando la toma de decisiones basada en datos, implementando análisis predictivo y creando experiencias personalizadas para sus clientes mediante tecnologías como LangChain, LangGraph, frameworks de ML y procesamiento de lenguaje natural.',
  },
  {
    question: '¿Qué es LangChain y por qué es importante para proyectos de IA?',
    answer:
      'LangChain es un framework que facilita el desarrollo de aplicaciones potenciadas por grandes modelos de lenguaje (LLMs). Su importancia radica en que permite construir aplicaciones más sofisticadas con LLMs, integrando fuentes de datos externas, habilitando la interacción con sistemas y APIs, y construyendo agentes inteligentes capaces de resolver tareas complejas mediante razonamiento.',
  },
  {
    question: '¿Qué ventajas ofrece RAG (Retrieval Augmented Generation) para mi empresa?',
    answer:
      'RAG combina la recuperación de información específica con la generación de texto de un LLM. Las ventajas para su empresa incluyen: respuestas más precisas basadas en sus datos corporativos, reducción de alucinaciones del modelo, menor necesidad de reentrenamiento, y la capacidad de responder preguntas sobre documentación interna, políticas de la empresa, o conocimiento específico de su industria que no está disponible públicamente.',
  },
  {
    question: '¿Cuánto tiempo toma implementar una solución de IA personalizada?',
    answer:
      'El tiempo de implementación varía según la complejidad del proyecto. Un prototipo funcional básico puede estar listo en 2-4 semanas. Proyectos más complejos con integración profunda en sistemas existentes pueden tomar de 2 a 6 meses. Desarrollamos con metodologías ágiles, entregando valor incremental a lo largo del proyecto para que pueda ver resultados desde las primeras etapas.',
  },
  {
    question: '¿Necesito grandes cantidades de datos para implementar soluciones de IA?',
    answer:
      'No necesariamente. Con el auge de los LLMs y técnicas como el aprendizaje por transferencia, podemos implementar soluciones efectivas incluso con conjuntos de datos relativamente pequeños. Las arquitecturas RAG nos permiten utilizar sus documentos existentes para crear sistemas de IA potentes sin necesidad de reentrenamiento completo de modelos, lo que reduce significativamente los requisitos de datos.',
  },
  {
    question: '¿Cómo se garantiza la privacidad y seguridad de nuestros datos?',
    answer:
      'Implementamos las mejores prácticas de seguridad en cada proyecto: cifrado de datos en reposo y en tránsito, autenticación multifactor, principio de privilegio mínimo, y evaluaciones regulares de seguridad. Para datos altamente sensibles, podemos trabajar con modelos que se ejecutan completamente en sus servidores privados o utilizar técnicas de anonimización y tokenización para proteger la información confidencial.',
  },
];

const SectionTitle: React.FC<{title: string; lead: string}> = ({title, lead}) => (
  <div className="flex max-w-[720px] flex-col gap-4">
    <h2 className="d-h2">{title}</h2>
    <p className="d-lead">{lead}</p>
  </div>
);

const AiEngineeringPage: React.FC = () => {
  const locale = useLocale();

  return (
    <Layout
      title={PAGE_META.services.title}
      description={PAGE_META.services.description}
      keywords={PAGE_META.services.keywords}
      ogImage="/images/perfil.jpeg"
      structuredData={getServicesPageSchema()}
      language={locale}>
      <div className="d-page">
        <PageHeader
          title="Servicios de AI Engineering"
          lead="Desarrollo de soluciones avanzadas de Inteligencia Artificial para optimizar procesos, automatizar tareas y mejorar la toma de decisiones de su negocio.">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn--lg d-btn--accent">
            Solicitar consulta
          </a>
          <a href="#metodologia" className="d-btn d-btn--lg d-btn--ink">
            Ver la metodología
          </a>
        </PageHeader>

        {/* Servicios destacados */}
        <section className="mx-auto max-w-[1200px] px-6 pt-8 sm:px-8 lg:pt-12">
          <div className="grid gap-4 md:grid-cols-3">
            {SERVICES.map(s => (
              <article key={s.title} className="d-card flex flex-col gap-4 p-7">
                <span className="d-initial text-[15px] text-dusk-accent" aria-hidden="true">
                  <i className={`fas ${s.icon}`} />
                </span>
                <h3 className="text-[21px]">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-dusk-muted">{s.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Metodología */}
        <section
          id="metodologia"
          className="mx-auto flex max-w-[1200px] scroll-mt-24 flex-col gap-10 px-6 pt-24 sm:px-8 lg:pt-36">
          <SectionTitle
            title="Metodología de trabajo"
            lead="Un enfoque estructurado para entregar soluciones de IA que generan impacto real."
          />
          <ol className="d-card flex flex-col px-6 sm:px-8">
            {STEPS.map(s => (
              <li
                key={s.step}
                className="grid gap-2 border-t border-dusk-line py-6 first:border-t-0 sm:grid-cols-[110px_1fr] sm:gap-8">
                <span className="d-num text-[28px] leading-none text-dusk-accent">{s.step}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[19px]">{s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-dusk-muted">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Preguntas frecuentes (ayudan con SEO) */}
        <section className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pt-24 sm:px-8 lg:pt-36">
          <SectionTitle
            title="Preguntas frecuentes"
            lead="Respuestas a las preguntas más comunes sobre servicios de AI Engineering."
          />
          <div className="d-card flex flex-col px-6 sm:px-8">
            {FAQS.map(f => (
              <details key={f.question} className="d-faq border-t border-dusk-line first:border-t-0">
                <summary className="flex items-start justify-between gap-6 py-6">
                  <h3 className="text-[18px] leading-snug">{f.question}</h3>
                  <span aria-hidden="true" className="d-faq__icon d-initial h-8 w-8 text-[18px] leading-none">
                    +
                  </span>
                </summary>
                <p className="max-w-[820px] pb-6 text-[15px] leading-relaxed text-dusk-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <PhotoCta
          title="¿Listo para potenciar su negocio con IA?"
          lead="Agende una consulta gratuita para discutir cómo podemos implementar soluciones de AI Engineering personalizadas para su organización.">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn--lg d-btn--accent">
            Solicitar consulta
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-[44px] items-center text-[15px] text-dusk-muted hover:text-dusk-text">
            {CONTACT_EMAIL}
          </a>
        </PhotoCta>
      </div>
    </Layout>
  );
};

export default AiEngineeringPage;

export const getStaticProps = getLocaleStaticProps('es');
