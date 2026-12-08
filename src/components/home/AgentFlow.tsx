import React from 'react';
import type {HomeContent} from '../../data/home';

/**
 * "Así piensa un agente": el grafo usuario → planner → retriever / herramientas
 * → guardrail → respuesta, con señales que recorren cada conexión.
 * En pantallas grandes es un grafo animado (SVG); en el celular, una lista de pasos.
 */

const EDGES = [
  {id: 'agent-e1', d: 'M90 180 L290 180'},
  {id: 'agent-e2', d: 'M290 180 C400 180 400 80 510 80'},
  {id: 'agent-e3', d: 'M290 180 C400 180 400 280 510 280'},
  {id: 'agent-e4', d: 'M510 80 C620 80 620 180 730 180'},
  {id: 'agent-e5', d: 'M510 280 C620 280 620 180 730 180'},
  {id: 'agent-e6', d: 'M730 180 L920 180'},
];

const PULSES = [
  {edge: 'agent-e1', begin: '0s', fill: '#FFF4E4'},
  {edge: 'agent-e2', begin: '0.7s', fill: '#A5AEF3'},
  {edge: 'agent-e3', begin: '1s', fill: '#A5AEF3'},
  {edge: 'agent-e4', begin: '1.4s', fill: '#F4B27E'},
  {edge: 'agent-e5', begin: '1.7s', fill: '#F4B27E'},
  {edge: 'agent-e6', begin: '2.1s', fill: '#FFF4E4'},
];

/** Posición de cada nodo en el grafo (en % del lienzo de 1000×360) y su estilo. */
const LAYOUT: Record<string, {left: string; top: string; tone: 'plain' | 'accent' | 'warm' | 'solid'}> = {
  usuario: {left: '9%', top: '50%', tone: 'plain'},
  planner: {left: '29%', top: '50%', tone: 'accent'},
  retriever: {left: '51%', top: '22.2%', tone: 'plain'},
  tools: {left: '51%', top: '77.8%', tone: 'plain'},
  guardrail: {left: '73%', top: '50%', tone: 'warm'},
  answer: {left: '92%', top: '50%', tone: 'solid'},
};

const TONE_CLASS = {
  plain: 'd-node',
  accent: 'd-node d-node--accent',
  warm: 'd-node d-node--warm',
  solid: 'd-node d-node--solid',
} as const;

const AgentFlow: React.FC<{content: HomeContent['agent']}> = ({content}) => (
  <section id="agente" className="scroll-mt-24">
    <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 pt-20 sm:px-8 lg:pt-28">
      <div className="flex max-w-[720px] flex-col gap-4">
        <p className="text-[15px] font-medium text-dusk-accent">{content.eyebrow}</p>
        <h2 className="d-h2">{content.title}</h2>
        <p className="d-lead">{content.lead}</p>
      </div>

      {/* Grafo animado (tablet y escritorio) */}
      <div className="d-card hidden overflow-hidden md:block">
        <div className="relative mx-auto aspect-[1000/360]">
          <svg aria-hidden="true" viewBox="0 0 1000 360" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="agentEdge" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#A5AEF3" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#F4B27E" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            {EDGES.map(e => (
              <path key={e.id} id={e.id} d={e.d} fill="none" stroke="url(#agentEdge)" strokeWidth="1.5" />
            ))}
            <g className="d-pulses">
              {PULSES.map(p => (
                <circle key={p.edge} r="5" fill={p.fill}>
                  <animateMotion dur="2.6s" begin={p.begin} repeatCount="indefinite">
                    <mpath href={`#${p.edge}`} xlinkHref={`#${p.edge}`} />
                  </animateMotion>
                </circle>
              ))}
            </g>
          </svg>
          {content.nodes.map(n => {
            const pos = LAYOUT[n.id];
            if (!pos) return null;
            return (
              <div key={n.id} className={TONE_CLASS[pos.tone]} style={{left: pos.left, top: pos.top}}>
                <div className="d-node__label">{n.label}</div>
                <div className="d-node__hint">{n.hint}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lista de pasos (celular) */}
      <ol className="d-card flex flex-col gap-0 p-5 md:hidden">
        {content.nodes.map((n, i) => (
          <li key={n.id} className="relative flex items-start gap-4 pb-5 last:pb-0">
            {i < content.nodes.length - 1 && (
              <span aria-hidden="true" className="absolute left-[11px] top-7 h-[calc(100%-20px)] w-px bg-dusk-line" />
            )}
            <span
              aria-hidden="true"
              className="mt-1 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full shadow-[inset_0_0_0_1px_var(--d-line-strong)]">
              <span className={`d-dot ${i === content.nodes.length - 1 ? '' : 'opacity-60'}`} />
            </span>
            <div>
              <div className="font-display text-[15px] font-medium text-dusk-text">{n.label}</div>
              <div className="text-[14px] text-dusk-muted">{n.hint}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default AgentFlow;
