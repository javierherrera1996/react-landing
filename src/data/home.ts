/**
 * Textos de la página de inicio (diseño "L · Red neuronal"), en español e inglés.
 * Las cifras salen del CV y del contenido anterior del sitio: no inventar nuevas.
 */
import type { SiteLocale } from '../utils/i18nStatic';

export const CALENDLY_URL = 'https://calendly.com/andreshebe96';
export const CONTACT_EMAIL = 'andreshebe96@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/javierherrerab';
export const GITHUB_URL = 'https://github.com/javierherrera1996';
export const CV_URL = { es: '/CV_JavierHerrera.pdf', en: '/CV_JavierHerrera_EN.pdf' } as const;

type AgentNode = { id: string; label: string; hint: string };
type Highlight = { value: string; text: string; accent?: boolean };
type Service = { tag: string; title: string; text: string; tone: 'accent' | 'warm' };
type Role = { org: string; period: string; role: string; text: string };
type Project = {
  context: string;
  title: string;
  text: string;
  results?: string[];
  stack: string[];
  link?: { href: string; label: string };
};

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
    /** Cifras cortas para la columna derecha del inicio (salen de "highlights"). */
    stats: { value: string; label: string }[];
  };
  agent: { eyebrow: string; title: string; lead: string; nodes: AgentNode[] };
  highlights: { title: string; items: Highlight[] };
  services: { title: string; items: Service[]; more: string };
  projects: { title: string; lead: string; items: Project[] };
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
    hint: 'Mueve el cursor sobre la foto',
    photoAlt: 'Retrato de Javier Herrera',
    badgeTitle: 'Arquitecto de soluciones de IA',
    badgeSub: 'AI Engineer · Profesor universitario',
    stats: [
      { value: '−30%', label: 'de revisión manual con RAG en Davivienda' },
      { value: '+20%', label: 'de resolución en el primer contacto' },
      { value: '+5 años', label: 'diseñando arquitecturas de IA' },
    ],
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
      { value: '−30%', text: 'de revisión manual con soluciones RAG en Banco Davivienda', accent: true },
      { value: '+20%', text: 'de resolución en el primer contacto en atención al cliente' },
      { value: '+5', text: 'años diseñando arquitecturas de IA y analítica de datos' },
      { value: '2', text: 'universidades donde enseño IA, machine learning e IA aplicada al Derecho' },
    ],
  },
  services: {
    title: 'Servicios.',
    items: [
      { tag: '01 · agentes', title: 'Agentes conversacionales', text: 'Consultan tus sistemas, responden y ejecutan tareas.', tone: 'accent' },
      { tag: '02 · rag', title: 'Documentos con RAG', text: 'Respuestas citadas sobre contratos, políticas e informes.', tone: 'accent' },
      { tag: '03 · automatización', title: 'Automatización con IA', text: 'Procesos que hoy requieren criterio humano.', tone: 'warm' },
      { tag: '04 · predicción', title: 'Analítica predictiva', text: 'Demanda, riesgo y comportamiento de clientes.', tone: 'warm' },
    ],
    more: 'Ver servicios y metodología',
  },
  projects: {
    title: 'Proyectos.',
    lead: 'Algunos de los sistemas que he diseñado y construido, de la banca a productos propios.',
    items: [
      {
        context: 'Banca · 2021 – 2025',
        title: 'IA conversacional y análisis de llamadas',
        text: 'Arquitecturas de IA para sistemas conversacionales y análisis automatizado de llamadas en Banco Davivienda, en un entorno financiero regulado, con soluciones RAG sobre LangChain.',
        results: ['−30% revisión manual', '+20% resolución en primer contacto'],
        stack: ['LangChain', 'RAG', 'NLP', 'Python'],
      },
      {
        context: 'Producto propio · código abierto',
        title: 'CHARLIE · Chatea con tu plata',
        text: 'Agente de finanzas personales para Colombia: lee las alertas de tus bancos en Gmail, organiza cada movimiento en Google Sheets y responde con tus números reales. Se instala como plugin de Claude.',
        stack: ['Claude', 'Agentes', 'Gmail API', 'Google Sheets', 'Python'],
        link: { href: 'https://github.com/javierherrera1996/mis-finanzas-personales-tracker', label: 'Ver en GitHub' },
      },
      {
        context: 'Factored AI & Data Hackathon 2026',
        title: 'LukAI · Atención bancaria AI-first',
        text: 'Sistema de atención al cliente para consultas de cuenta y pagos, que pasa a un humano con el caso estructurado cuando hay cargos no reconocidos.',
        stack: ['Python', 'Agentes', 'Machine learning'],
      },
      {
        context: 'Orquestación empresarial',
        title: 'Agentes que conectan Salesforce y SAP',
        text: 'Califica y enruta leads, clasifica tickets de soporte y actúa en Salesforce con el contexto de clientes y pedidos de SAP. Enrutamiento determinista y trazable de punta a punta.',
        stack: ['LangGraph', 'FastAPI', 'LangSmith'],
        link: { href: 'https://github.com/javierherrera1996/langgraph-salesforce-sap-demo', label: 'Ver en GitHub' },
      },
      {
        context: 'Legal tech · SaaS',
        title: 'dottz · Gestión legal con IA',
        text: 'Plataforma para abogados colombianos donde la IA es parte de cada módulo. Backend API-first y orientado a datos, con seguridad como prioridad para información legal sensible.',
        stack: ['FastAPI', 'LLMs', 'Supabase', 'TypeScript'],
      },
      {
        context: 'Optimización · restaurante en Bogotá',
        title: 'Horarios de turnos optimizados',
        text: 'Genera el horario semanal del equipo con optimización entera, respeta las reglas de descanso y cobertura y explica cuando una semana no se puede programar. Un asistente con Claude traduce pedidos en lenguaje natural.',
        stack: ['OR-Tools CP-SAT', 'Apps Script', 'Google Sheets', 'Claude'],
      },
    ],
  },
  journey: {
    title: 'Trayectoria.',
    lead: 'Del análisis de datos a arquitecturas de agentes de IA, y en el aula enseñando lo que construyo.',
    roles: [
      {
        org: 'Globant',
        period: '2025 – hoy',
        role: 'Ingeniero de IA y líder técnico',
        text: 'Diseño de arquitecturas de agentes de IA empresariales con LangChain, evaluando patrones con LangGraph y Google ADK. Pruebas de concepto con prácticas de calidad, monitoreo y gobernanza.',
      },
      {
        org: 'Banco Davivienda',
        period: '2021 – 2025',
        role: 'Científico de datos sénior',
        text: 'Arquitecturas de IA para sistemas conversacionales y análisis automatizado de llamadas. Soluciones RAG con LangChain: −30% en revisión manual y +20% en resolución en el primer contacto.',
      },
      {
        org: 'Universidad Católica de Colombia',
        period: '2026',
        role: 'Profesor de posgrado',
        text: 'Deep Learning e IA aplicada al Derecho para estudiantes de especialización, con principios de uso responsable de la IA.',
      },
      {
        org: 'Universidad Sergio Arboleda',
        period: '2024 – 2025',
        role: 'Profesor universitario',
        text: 'Cursos de IA, machine learning, métodos predictivos y analítica, con acompañamiento de proyectos de investigación aplicada.',
      },
      {
        org: 'iData · UC Berkeley · U. Javeriana',
        period: '2019 – 2021',
        role: 'Científico de datos e investigador',
        text: 'Proyectos de analítica aplicada y procesamiento de lenguaje natural.',
      },
    ],
    studiesTitle: 'Formación',
    studies: [
      'Maestría en Economía (en curso) · Universidad de los Andes',
      'Economía · Pontificia Universidad Javeriana',
      'IBM Data Science · IBM AI Engineering',
      'DS4A · Correlation One',
      'MBA Fundamentals · London School of Economics',
      'Inglés C1 · EF Manchester',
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
    hint: 'Move your cursor over the photo',
    photoAlt: 'Portrait of Javier Herrera',
    badgeTitle: 'AI Solutions Architect',
    badgeSub: 'AI Engineer · University Lecturer',
    stats: [
      { value: '−30%', label: 'manual review with RAG at Davivienda' },
      { value: '+20%', label: 'first-contact resolution' },
      { value: '+5 yrs', label: 'designing AI architectures' },
    ],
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
      { value: '−30%', text: 'manual review time with RAG solutions at Banco Davivienda', accent: true },
      { value: '+20%', text: 'first-contact resolution in customer service' },
      { value: '+5', text: 'years designing AI architectures and data analytics' },
      { value: '2', text: 'universities where I teach AI, machine learning and AI applied to Law' },
    ],
  },
  services: {
    title: 'Services.',
    items: [
      { tag: '01 · agents', title: 'Conversational agents', text: 'They query your systems, answer and carry out tasks.', tone: 'accent' },
      { tag: '02 · rag', title: 'Documents with RAG', text: 'Cited answers over contracts, policies and reports.', tone: 'accent' },
      { tag: '03 · automation', title: 'AI automation', text: 'Processes that today need human judgment.', tone: 'warm' },
      { tag: '04 · prediction', title: 'Predictive analytics', text: 'Demand, risk and customer behavior.', tone: 'warm' },
    ],
    more: 'See services and methodology',
  },
  projects: {
    title: 'Projects.',
    lead: "Some of the systems I've designed and built, from banking to my own products.",
    items: [
      {
        context: 'Banking · 2021 – 2025',
        title: 'Conversational AI and call analysis',
        text: 'AI architectures for conversational systems and automated call analysis at Banco Davivienda, in a regulated financial environment, with RAG solutions on LangChain.',
        results: ['−30% manual review', '+20% first-contact resolution'],
        stack: ['LangChain', 'RAG', 'NLP', 'Python'],
      },
      {
        context: 'Own product · open source',
        title: 'CHARLIE · Chat with your money',
        text: 'A personal finance agent for Colombia: it reads your bank alerts in Gmail, organizes every transaction in Google Sheets and answers with your real numbers. Installs as a Claude plugin.',
        stack: ['Claude', 'Agents', 'Gmail API', 'Google Sheets', 'Python'],
        link: { href: 'https://github.com/javierherrera1996/mis-finanzas-personales-tracker', label: 'View on GitHub' },
      },
      {
        context: 'Factored AI & Data Hackathon 2026',
        title: 'LukAI · AI-first banking support',
        text: 'A customer service system for account and payment questions that hands off to a human with a structured case when there are unrecognized charges.',
        stack: ['Python', 'Agents', 'Machine learning'],
      },
      {
        context: 'Enterprise orchestration',
        title: 'Agents connecting Salesforce and SAP',
        text: 'Qualifies and routes leads, triages support tickets and acts in Salesforce with customer and order context from SAP. Deterministic routing, traceable end to end.',
        stack: ['LangGraph', 'FastAPI', 'LangSmith'],
        link: { href: 'https://github.com/javierherrera1996/langgraph-salesforce-sap-demo', label: 'View on GitHub' },
      },
      {
        context: 'Legal tech · SaaS',
        title: 'dottz · AI legal management',
        text: 'A platform for Colombian lawyers where AI is part of every module. API-first, data-driven backend with security as the top priority for sensitive legal information.',
        stack: ['FastAPI', 'LLMs', 'Supabase', 'TypeScript'],
      },
      {
        context: 'Optimization · restaurant in Bogotá',
        title: 'Optimized shift schedules',
        text: "Builds the team's weekly schedule with integer optimization, respects rest and coverage rules and explains when a week can't be scheduled. A Claude assistant turns plain-language requests into changes.",
        stack: ['OR-Tools CP-SAT', 'Apps Script', 'Google Sheets', 'Claude'],
      },
    ],
  },
  journey: {
    title: 'Experience.',
    lead: 'From data analysis to AI agent architectures, and in the classroom teaching what I build.',
    roles: [
      {
        org: 'Globant',
        period: '2025 – present',
        role: 'AI Engineer & Technical Lead',
        text: 'Design of enterprise AI agent architectures with LangChain, evaluating patterns with LangGraph and Google ADK. Proofs of concept with quality, monitoring and governance practices.',
      },
      {
        org: 'Banco Davivienda',
        period: '2021 – 2025',
        role: 'Senior Data Scientist',
        text: 'AI architectures for conversational systems and automated call analysis. RAG solutions with LangChain: −30% manual review time and +20% first-contact resolution.',
      },
      {
        org: 'Universidad Católica de Colombia',
        period: '2026',
        role: 'Graduate Lecturer',
        text: 'Deep Learning and AI applied to Law for graduate specialization students, with responsible AI principles.',
      },
      {
        org: 'Universidad Sergio Arboleda',
        period: '2024 – 2025',
        role: 'University Lecturer',
        text: 'Courses in AI, machine learning, predictive methods and analytics, mentoring applied research projects.',
      },
      {
        org: 'iData · UC Berkeley · U. Javeriana',
        period: '2019 – 2021',
        role: 'Data Scientist & Research Assistant',
        text: 'Applied analytics and natural language processing projects.',
      },
    ],
    studiesTitle: 'Education',
    studies: [
      "Master's in Economics (in progress) · Universidad de los Andes",
      'B.A. in Economics · Pontificia Universidad Javeriana',
      'IBM Data Science · IBM AI Engineering',
      'DS4A · Correlation One',
      'MBA Fundamentals · London School of Economics',
      'English C1 · EF Manchester',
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
