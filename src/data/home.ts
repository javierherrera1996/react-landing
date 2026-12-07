/**
 * Textos de la página de inicio (diseño "L · Red neuronal"), en español e inglés.
 * Las cifras salen del CV y del contenido anterior del sitio: no inventar nuevas.
 */
import type { SiteLocale } from '../utils/i18nStatic';

export const CALENDLY_URL = 'https://calendly.com/andreshebe96';
export const CONTACT_EMAIL = 'andreshebe96@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/javierherrerab';
export const GITHUB_URL = 'https://github.com/javierherrera1996';
export const CV_URL = '/CV_JavierHerrera.pdf';

type AgentNode = { id: string; label: string; hint: string };
type Highlight = { value: string; text: string; accent?: boolean };
type Service = { tag: string; title: string; text: string; tone: 'cyan' | 'violet' };
type Role = { org: string; period: string; role: string; text: string };

export interface HomeContent {
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    hint: string;
    photoAlt: string;
    badgeTitle: string;
    badgeSub: string;
  };
  agent: { eyebrow: string; title: string; lead: string; nodes: AgentNode[] };
  highlights: { title: string; items: Highlight[] };
  services: { title: string; items: Service[]; more: string };
  journey: { title: string; lead: string; roles: Role[]; studiesTitle: string; studies: string[] };
  contact: { title: string; lead: string; cta: string };
  footer: { tagline: string };
}

const es: HomeContent = {
  hero: {
    eyebrow: 'Consultoría boutique en IA',
    titleStart: 'Agentes de IA, hechos',
    titleAccent: 'a la medida.',
    lead: 'Conecto modelos, datos y sistemas en agentes que razonan y actúan. LangChain, LangGraph, RAG y modelos predictivos para banca, salud y seguros.',
    primaryCta: 'Reservar una sesión privada',
    secondaryCta: 'Ver cómo funciona',
    hint: 'Mueve el cursor sobre la red',
    photoAlt: 'Retrato de Javier Herrera',
    badgeTitle: 'AI Engineer & Data Scientist',
    badgeSub: 'Docente · Universidad Sergio Arboleda',
  },
  agent: {
    eyebrow: 'Cómo funciona',
    title: 'Así piensa un agente.',
    lead: 'Cada señal es un paso: decide, busca, consulta, revisa y responde. Lo diseño como un grafo con LangGraph para que sea predecible y auditable.',
    nodes: [
      { id: 'usuario', label: 'usuario', hint: 'hace una pregunta' },
      { id: 'planner', label: 'planner', hint: 'decide el camino' },
      { id: 'retriever', label: 'retriever', hint: 'busca en documentos' },
      { id: 'tools', label: 'herramientas', hint: 'consulta tus sistemas' },
      { id: 'guardrail', label: 'guardrail', hint: 'revisa la respuesta' },
      { id: 'answer', label: 'respuesta', hint: 'con citas' },
    ],
  },
  highlights: {
    title: 'Lo más destacado.',
    items: [
      { value: '−30%', text: 'de revisión manual con agentes RAG en Banco Davivienda', accent: true },
      { value: '+5', text: 'años construyendo IA y analítica de datos' },
      { value: '4', text: 'cursos de pregrado y posgrado en ML, analítica y big data' },
    ],
  },
  services: {
    title: 'Servicios.',
    items: [
      { tag: '01 · agentes', title: 'Agentes conversacionales', text: 'Consultan tus sistemas, responden y ejecutan tareas.', tone: 'cyan' },
      { tag: '02 · rag', title: 'Documentos con RAG', text: 'Respuestas citadas sobre contratos, políticas e informes.', tone: 'cyan' },
      { tag: '03 · automatización', title: 'Automatización con IA', text: 'Procesos que hoy requieren criterio humano.', tone: 'violet' },
      { tag: '04 · predicción', title: 'Analítica predictiva', text: 'Demanda, riesgo y comportamiento de clientes.', tone: 'violet' },
    ],
    more: 'Ver servicios y metodología',
  },
  journey: {
    title: 'Trayectoria.',
    lead: 'Del análisis de datos a agentes de IA en producción, y en el aula enseñando lo que construyo.',
    roles: [
      {
        org: 'Banco Davivienda',
        period: 'Ago 2021 – hoy',
        role: 'Senior Data Scientist · Desarrollador de agentes de IA',
        text: 'Análisis de llamadas con IA y agentes conversacionales con LangChain (RAG) y LangGraph. Redujeron 30% el tiempo de revisión manual.',
      },
      {
        org: 'Universidad Sergio Arboleda',
        period: 'Abr 2024 – hoy',
        role: 'Profesor de cátedra',
        text: 'Métodos predictivos, marketing analytics, data analytics y big data, en pregrado y posgrado.',
      },
      {
        org: 'iData · UC Berkeley · Cáritas · U. Javeriana',
        period: '2019 – 2021',
        role: 'Data Scientist e investigador',
        text: 'Pronóstico de demanda para retail y salud (+15% de precisión) e investigación en text mining y NLP (+40% en clasificación).',
      },
    ],
    studiesTitle: 'Formación',
    studies: [
      'Maestría en Economía · Universidad de los Andes',
      'Economía · Pontificia Universidad Javeriana',
      'IBM AI Engineering · IBM Data Science',
      'DS4A · Correlation One',
      'MBA Fundamentals · LSE',
    ],
  },
  contact: {
    title: 'Conectemos tu proceso a un agente.',
    lead: 'Una conversación privada de 30 minutos para revisar por dónde empezar.',
    cta: 'Reservar en Calendly',
  },
  footer: { tagline: 'Consultoría boutique en IA' },
};

const en: HomeContent = {
  hero: {
    eyebrow: 'Boutique AI consulting',
    titleStart: 'AI agents,',
    titleAccent: 'built to fit.',
    lead: 'I connect models, data and systems into agents that reason and act. LangChain, LangGraph, RAG and predictive models for banking, healthcare and insurance.',
    primaryCta: 'Book a private session',
    secondaryCta: 'See how it works',
    hint: 'Move your cursor over the network',
    photoAlt: 'Portrait of Javier Herrera',
    badgeTitle: 'AI Engineer & Data Scientist',
    badgeSub: 'Lecturer · Universidad Sergio Arboleda',
  },
  agent: {
    eyebrow: 'How it works',
    title: 'How an agent thinks.',
    lead: 'Each signal is a step: decide, search, query, check and answer. I design it as a LangGraph graph so it stays predictable and auditable.',
    nodes: [
      { id: 'usuario', label: 'user', hint: 'asks a question' },
      { id: 'planner', label: 'planner', hint: 'chooses the path' },
      { id: 'retriever', label: 'retriever', hint: 'searches documents' },
      { id: 'tools', label: 'tools', hint: 'queries your systems' },
      { id: 'guardrail', label: 'guardrail', hint: 'checks the answer' },
      { id: 'answer', label: 'answer', hint: 'with citations' },
    ],
  },
  highlights: {
    title: 'Highlights.',
    items: [
      { value: '−30%', text: 'manual review time with RAG agents at Banco Davivienda', accent: true },
      { value: '+5', text: 'years building AI and data analytics' },
      { value: '4', text: 'undergraduate and graduate courses in ML, analytics and big data' },
    ],
  },
  services: {
    title: 'Services.',
    items: [
      { tag: '01 · agents', title: 'Conversational agents', text: 'They query your systems, answer and carry out tasks.', tone: 'cyan' },
      { tag: '02 · rag', title: 'Documents with RAG', text: 'Cited answers over contracts, policies and reports.', tone: 'cyan' },
      { tag: '03 · automation', title: 'AI automation', text: 'Processes that today need human judgment.', tone: 'violet' },
      { tag: '04 · prediction', title: 'Predictive analytics', text: 'Demand, risk and customer behavior.', tone: 'violet' },
    ],
    more: 'See services and methodology',
  },
  journey: {
    title: 'Experience.',
    lead: 'From data analysis to AI agents in production, and in the classroom teaching what I build.',
    roles: [
      {
        org: 'Banco Davivienda',
        period: 'Aug 2021 – present',
        role: 'Senior Data Scientist · AI Agent Developer',
        text: 'AI call analysis and conversational agents with LangChain (RAG) and LangGraph. They cut manual review time by 30%.',
      },
      {
        org: 'Universidad Sergio Arboleda',
        period: 'Apr 2024 – present',
        role: 'Adjunct Professor',
        text: 'Predictive methods, marketing analytics, data analytics and big data, for undergraduate and graduate students.',
      },
      {
        org: 'iData · UC Berkeley · Cáritas · U. Javeriana',
        period: '2019 – 2021',
        role: 'Data Scientist & Researcher',
        text: 'Demand forecasting for retail and healthcare (+15% accuracy) and research in text mining and NLP (+40% in classification).',
      },
    ],
    studiesTitle: 'Education',
    studies: [
      "Master's in Economics · Universidad de los Andes",
      'Economics · Pontificia Universidad Javeriana',
      'IBM AI Engineering · IBM Data Science',
      'DS4A · Correlation One',
      'MBA Fundamentals · LSE',
    ],
  },
  contact: {
    title: "Let's connect your process to an agent.",
    lead: 'A private 30-minute conversation to work out where to start.',
    cta: 'Book on Calendly',
  },
  footer: { tagline: 'Boutique AI consulting' },
};

export const homeContent: Record<SiteLocale, HomeContent> = { es, en };
