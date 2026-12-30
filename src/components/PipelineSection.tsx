import { useState } from 'react';
import { pipelineStages } from '../data/content';

function StageVisual({ id, active }: { id: string; active: boolean }) {
  const accent = active ? '#1F6F43' : '#7E8A84';
  const soft = active ? '#A8E6BE' : '#D7DEDA';
  if (id === '01') {
    return (
      <svg viewBox="0 0 260 180" className="w-full h-auto" aria-hidden="true">
        <rect x="1" y="1" width="258" height="178" rx="10" fill="none" stroke="rgba(17,19,21,0.08)" />
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 10 }).map((__, col) => {
            const on = (row === 2 && col > 2 && col < 7) || (row === 3 && col > 1 && col < 8);
            return (
              <circle
                key={`${row}-${col}`}
                cx={30 + col * 22}
                cy={38 + row * 20}
                r={on ? 4.2 : 2.2}
                fill={on ? (active ? '#D9F279' : '#C7D9CE') : '#DCE3E0'}
                stroke={on ? accent : 'none'}
                strokeWidth="0.8"
              />
            );
          })
        )}
        <path d="M74 78h112" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M96 58c18 0 18 40 36 40s18-40 36-40" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        <text x="130" y="160" textAnchor="middle" fontSize="9" fill="#6D7276" style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>GUIDE MAP</text>
      </svg>
    );
  }
  if (id === '02') {
    const bars = [28, 52, 74, 96, 118, 86, 64, 44];
    return (
      <svg viewBox="0 0 260 180" className="w-full h-auto" aria-hidden="true">
        <rect x="1" y="1" width="258" height="178" rx="10" fill="none" stroke="rgba(17,19,21,0.08)" />
        <line x1="34" y1="138" x2="226" y2="138" stroke="rgba(17,19,21,0.14)" />
        <line x1="34" y1="30" x2="34" y2="138" stroke="rgba(17,19,21,0.14)" />
        {bars.map((h, i) => {
          const x = 48 + i * 21;
          const y = 138 - h;
          const highlight = i === 4;
          return (
            <g key={i}>
              <rect x={x} y={y} width="12" height={h} rx="3" fill={highlight ? (active ? '#1F6F43' : '#8FA99A') : soft} opacity={highlight ? 1 : 0.85} />
              {highlight && <rect x={x - 2} y={y - 2} width="16" height={h + 4} rx="4" fill="none" stroke="#D9F279" strokeWidth="1" />}
            </g>
          );
        })}
        <path d="M54 110 L96 72 L138 36 L180 58 L210 84" fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        {[[54,110],[96,72],[138,36],[180,58],[210,84]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill="#FAFBFB" stroke={accent} strokeWidth="1.2" />
        ))}
        <text x="130" y="160" textAnchor="middle" fontSize="9" fill="#6D7276" style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>PREDICTIVE MODEL</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 180" className="w-full h-auto" aria-hidden="true">
      <rect x="1" y="1" width="258" height="178" rx="10" fill="none" stroke="rgba(17,19,21,0.08)" />
      <path d="M60 115c0-30 20-52 50-52h40c30 0 50 22 50 52" fill="none" stroke="rgba(17,19,21,0.12)" strokeWidth="1.2" />
      <path d="M74 115c0-22 15-38 38-38h36c23 0 38 16 38 38" fill="none" stroke="rgba(17,19,21,0.12)" strokeWidth="1.2" />
      <path d="M88 115c0-14 10-24 26-24h32c16 0 26 10 26 24" fill={active ? 'rgba(168,230,190,0.28)' : 'rgba(17,19,21,0.03)'} stroke={accent} strokeWidth="1.2" />
      <circle cx="130" cy="112" r="10" fill={active ? '#D9F279' : '#DCE3E0'} stroke={accent} strokeWidth="1" />
      <path d="M126 112l3 3 6-7" fill="none" stroke="#1F6F43" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 132h144" stroke="rgba(17,19,21,0.12)" />
      <text x="130" y="160" textAnchor="middle" fontSize="9" fill="#6D7276" style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>IN VIVO CONFIRMATION</text>
    </svg>
  );
}

export function PipelineSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="pipeline" className="section-pad bg-[#FAFBFB]">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">The platform</p>
            <h2 className="display text-[clamp(40px,5.8vw,88px)] text-[#111315]">
              Every editor
              <span className="block text-[#5A5F63]">is a model first.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-[17px] leading-[1.8] text-[#4A4F53] max-w-[520px]">
              We design, predict, and validate each epigenetic editor as a closed loop—so what reaches the clinic
              is informed by thousands of simulated and measured outcomes.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-4 min-h-[520px]" role="tablist" aria-label="Pipeline stages">
          {pipelineStages.map((stage, i) => {
            const isActive = active === i;
            return (
              <button
                key={stage.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`pipeline-panel-${stage.id}`}
                id={`pipeline-tab-${stage.id}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`pipeline-tab text-left rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden flex flex-col ${
                  isActive
                    ? 'lg:flex-[1.6] bg-[#FCFDFC] border-[rgba(31,111,67,0.22)] panel-shadow'
                    : 'lg:flex-[0.72] bg-[#F6F8F7] border-[rgba(17,19,21,0.1)] hover:border-[rgba(17,19,21,0.22)]'
                }`}
                style={{ minWidth: 0 }}
              >
                <div className="p-6 md:p-7 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-[12px] tracking-[0.1em] ${isActive ? 'text-[#1F6F43]' : 'text-[#7A8084]'}`}>
                        {stage.id}
                      </span>
                      <span className={`inline-block w-8 h-px ${isActive ? 'bg-[#1F6F43]' : 'bg-[rgba(17,19,21,0.18)]'}`} />
                      <span className={`font-mono text-[10px] tracking-[0.16em] uppercase ${isActive ? 'text-[#4A5A52]' : 'text-[#7A8084]'}`}>
                        {stage.name}
                      </span>
                    </div>
                    <span className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? 'border-[#1F6F43] bg-[#EAF6EE] text-[#1F6F43]' : 'border-[rgba(17,19,21,0.16)] text-[#7A8084]'
                    }`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d={isActive ? 'M5 12h14' : 'M12 5v14M5 12h14'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </div>

                  <h3 className={`text-[28px] md:text-[34px] tracking-[-0.03em] font-medium leading-[1.05] mb-5 ${isActive ? 'text-[#111315]' : 'text-[#3E4347]'}`}>
                    {stage.title}
                  </h3>

                  <div className={`transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-70 lg:opacity-50'}`}>
                    <p className={`text-[15px] leading-[1.8] text-[#4A4F53] max-w-[520px] ${isActive ? '' : 'lg:line-clamp-3'}`}>
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <StageVisual id={stage.id} active={isActive} />
                  </div>

                  <div className={`mt-auto pt-6 border-t border-[rgba(17,19,21,0.08)] transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'lg:opacity-0 lg:translate-y-2 lg:pointer-events-none'}`}>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5">
                      {stage.bullets.map((b) => (
                        <span key={b} className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.06em] uppercase text-[#5A5F63]">
                          <span className="w-1 h-1 rounded-full bg-[#1F6F43]" />
                          {b}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[24px] tracking-[-0.02em] text-[#111315]">{stage.metric.value}</span>
                      <span className="text-[13px] text-[#6D7276]">{stage.metric.label}</span>
                    </div>
                  </div>

                  {!isActive && (
                    <div className="mt-auto pt-6 hidden lg:block">
                      <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#7A8084]">Select to expand</p>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
