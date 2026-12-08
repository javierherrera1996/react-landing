import React from 'react';
import Layout from '../components/Layout';
import {useLocale} from 'next-intl';
import {getLocaleStaticProps} from '../utils/i18nStatic';
import PageHeader from '../components/dusk/PageHeader';
import PhotoCta from '../components/dusk/PhotoCta';
import {CONTACT_EMAIL} from '../data/home';

/** Academia, con el tema Dusk (mismas piezas que el inicio). */

interface Course {
  id: string;
  title: string;
  description: string;
  level: 'pregrado' | 'posgrado';
  icon: string;
}

const courses: Course[] = [
  {
    id: 'metodos-predictivos',
    title: 'Métodos Predictivos',
    description:
      'Curso enfocado en técnicas de Machine Learning para análisis predictivo y modelado estadístico avanzado.',
    level: 'pregrado',
    icon: 'fa-chart-line',
  },
  {
    id: 'marketing-analytics',
    title: 'Análisis de Redes Sociales (Marketing Analytics)',
    description:
      'Estudio de técnicas para analizar datos de redes sociales y su aplicación en estrategias de marketing digital.',
    level: 'pregrado',
    icon: 'fa-share-nodes',
  },
  {
    id: 'data-analytics',
    title: 'Recolección y Exploración de Datos (Data Analytics)',
    description:
      'Fundamentos de recolección, limpieza, transformación y visualización de datos para análisis efectivo.',
    level: 'pregrado',
    icon: 'fa-database',
  },
  {
    id: 'big-data',
    title: 'Tecnología y Soluciones de Big Data',
    description:
      'Estudio de tecnologías y arquitecturas para el procesamiento y análisis de grandes volúmenes de datos.',
    level: 'posgrado',
    icon: 'fa-server',
  },
];

const AcademiaPage: React.FC = () => {
  const locale = useLocale();

  return (
    <Layout
      title="Academia | Javier Herrera - Profesor de Data Science y Machine Learning"
      description="Recursos académicos, material de clase y syllabus para estudiantes de pregrado y posgrado en Data Science, Machine Learning y Analytics."
      keywords="academia, profesor, data science, machine learning, analytics, métodos predictivos, big data, marketing analytics"
      language={locale}>
      <div className="d-page">
        <PageHeader
          eyebrow="Academia"
          title="Enseño lo que construyo."
          lead="Recursos académicos, material de clase y syllabus para estudiantes de pregrado y posgrado en Data Science, Machine Learning y Analytics."
          aside={
            <div className="d-glass hidden w-[340px] flex-col gap-4 p-5 text-dusk-text lg:flex">
              <img
                src="/images/perfil.jpeg"
                alt="Javier Herrera"
                width={460}
                height={460}
                className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_30%]"
              />
              <div>
                <p className="font-display text-[18px] font-medium">Javier Herrera</p>
                <p className="text-[14px] text-dusk-muted">Profesor universitario · IA y analítica</p>
              </div>
            </div>
          }>
          <a href="#cursos" className="d-btn d-btn--lg d-btn--accent">
            Ver cursos
          </a>
        </PageHeader>

        {/* Cursos */}
        <section
          id="cursos"
          className="mx-auto flex max-w-[1200px] scroll-mt-24 flex-col gap-10 px-6 pt-16 sm:px-8 lg:pt-24">
          <div className="flex max-w-[720px] flex-col gap-4">
            <h2 className="d-h2">Cursos impartidos</h2>
            <p className="d-lead">Pregrado y posgrado en data science, machine learning y analítica.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {courses.map(course => (
              <article key={course.id} className="d-card flex flex-col gap-4 p-7">
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`d-initial text-[15px] ${
                      course.level === 'posgrado' ? 'text-dusk-warm' : 'text-dusk-accent'
                    }`}
                    aria-hidden="true">
                    <i className={`fas ${course.icon}`} />
                  </span>
                  <span className="d-pill">
                    <span className={`d-dot ${course.level === 'posgrado' ? 'd-dot--warm' : ''}`} aria-hidden="true" />
                    {course.level === 'posgrado' ? 'Posgrado' : 'Pregrado'}
                  </span>
                </div>
                <h3 className="text-[21px] leading-snug">{course.title}</h3>
                <p className="text-[15px] leading-relaxed text-dusk-muted">{course.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Filosofía de enseñanza: panel claro, como en el tema */}
        <section className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pt-24 sm:px-8 lg:pt-36">
          <h2 className="d-h2">Mi filosofía de enseñanza</h2>
          <div className="d-paper p-4 sm:p-8 lg:p-12">
            <div className="d-paper-card mx-auto flex max-w-[760px] flex-col gap-4 p-7 text-[17px] leading-relaxed text-dusk-ink-soft sm:p-10">
              <p>
                Mi enfoque de enseñanza se basa en combinar fundamentos teóricos sólidos con aplicaciones prácticas del
                mundo real. Creo firmemente que los estudiantes aprenden mejor cuando pueden aplicar inmediatamente los
                conceptos a problemas relevantes y actuales.
              </p>
              <p>
                Como profesional activo en el campo de la Inteligencia Artificial y Data Science, traigo a mis clases
                experiencias reales y casos de estudio actualizados que permiten a los estudiantes entender no solo el
                &quot;cómo&quot; sino también el &quot;por qué&quot; detrás de cada técnica y metodología.
              </p>
              <p>
                Mi objetivo es formar profesionales que no solo dominen las herramientas técnicas, sino que también
                desarrollen pensamiento crítico y capacidad para adaptarse a un campo en constante evolución.
              </p>
            </div>
          </div>
        </section>

        <PhotoCta
          title="¿Necesitas ayuda adicional?"
          lead="Si eres estudiante y necesitas orientación adicional o tienes preguntas sobre el material del curso, no dudes en contactarme.">
          <a href={`mailto:${CONTACT_EMAIL}`} className="d-btn d-btn--lg d-btn--accent">
            Escribirme por correo
          </a>
        </PhotoCta>
      </div>
    </Layout>
  );
};

export default AcademiaPage;

export const getStaticProps = getLocaleStaticProps('es');
