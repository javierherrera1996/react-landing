import React from 'react';
import type { HomeContent } from '../../data/home';

/**
 * "Así piensa un agente": el grafo usuario → planner → retriever / herramientas
 * → guardrail → respuesta, con señales que recorren cada conexión.
 * En pantallas grandes es un grafo animado (SVG); en el celular, una lista de pasos.
 */

const EDGES = [
  { id: 'agent-e1', d: 'M90 180 L290 180' },
  { id: 'agent-e2', d: 'M290 180 C400 180 400 80 510 80' },
  { id: 'agent-e3', d: 'M290 180 C400 180 400 280 510 280' },
  { id: 'agent-e4', d: 'M510 80 C620 80 620 180 730 180' },
  { id: 'agent-e5', d: 'M510 280 C620 280 620 180 730 180' },
  { id: 'agent-e6', d: 'M730 180 L920 180' },
];

const PULSES = [
  { edge: 'agent-e1', begin: '0s', fill: '#FFFFFF' },
  { edge: 'agent-e2', begin: '0.7s', fill: '#64D2FF' },
  { edge: 'agent-e3', begin: '1s', fill: '#64D2FF' },
  { edge: 'agent-e4', begin: '1.4s', fill: '#BF5AF2' },
  { edge: 'agent-e5', begin: '1.7s', fill: '#BF5AF2' },
  { edge: 'agent-e6', begin: '2.1s', fill: '#FFFFFF' },
];

/** Posición de cada nodo en el grafo (en % del lienzo de 1000×360) y su estilo. */
const LAYOUT: Record<string, { left: string; top: string; tone: 'plain' | 'cyan' | 'violet' | 'solid' }> = {
  usuario: { left: '9%', top: '50%', tone: 'plain' },
  planner: { left: '29%', top: '50%', tone: 'cyan' },
  retriever: { left: '51%', top: '22.2%', tone: 'plain' },
  tools: { left: '51%', top: '77.8%', tone: 'plain' },
  guardrail: { left: '73%', top: '50%', tone: 'violet' },
  answer: { left: '92%', top: '50%', tone: 'solid' },
};

const TONE_CLASS = {
  plain: 'l-node',
  cyan: 'l-node l-node--cyan',
  violet: 'l-node l-node--violet',
  solid: 'l-node l-node--solid',
} as const;

const AgentFlow: React.FC<{ content: HomeContent['agent'] }> = ({ content }) => (
  <section id="agente" className="scroll-mt-28 border-t border-white/[0.06]">
    <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 pt-24 sm:px-8 lg:pt-32">
      <div className="flex max-w-[720px] flex-col gap-3.5">
        <p className="l-eyebrow text-[#64D2FF]">{content.eyebrow}</p>
        <h2 className="l-h2">{content.title}</h2>
        <p className="text-[17px] font-light leading-relaxed text-[#A3AABB]">{content.lead}</p>
      </div>

      {/* Grafo animado (tablet y escritorio) */}
      <div className="l-panel hidden overflow-hidden md:block">
        <div className="relative mx-auto aspect-[1000/360]">
          <svg aria-hidden="true" viewBox="0 0 1000 360" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="agentEdge" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#64D2FF" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#BF5AF2" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {EDGES.map(e => (
              <path key={e.id} id={e.id} d={e.d} fill="none" stroke="url(#agentEdge)" strokeWidth="1.5" />
            ))}
            <g className="l-pulses">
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
              <div key={n.id} className={TONE_CLASS[pos.tone]} style={{ left: pos.left, top: pos.top }}>
                <div className="l-node__label">{n.label}</div>
                <div className="l-node__hint">{n.hint}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lista de pasos (celular) */}
      <ol className="l-panel flex flex-col gap-0 p-5 md:hidden">
        {content.nodes.map((n, i) => (
          <li key={n.id} className="relative flex items-start gap-4 pb-5 last:pb-0">
            {i < content.nodes.length - 1 && (
              <span aria-hidden="true" className="absolute left-[11px] top-7 h-[calc(100%-20px)] w-px bg-gradient-to-b from-[#64D2FF]/60 to-[#BF5AF2]/60" />
            )}
            <span aria-hidden="true" className="mt-1 h-[22px] w-[22px] shrink-0 rounded-full border border-white/20 bg-gradient-to-br from-[#64D2FF] to-[#BF5AF2] p-[5px]">
              <span className="block h-full w-full rounded-full bg-[#03040A]" />
            </span>
            <div>
              <div className="font-mono text-[13px] text-[#F5F5F7]">{n.label}</div>
              <div className="text-[13px] text-[#A3AABB]">{n.hint}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default AgentFlow;
