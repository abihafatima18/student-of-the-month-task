import { useMemo, useState } from 'react';

type Stage = 0 | 1 | 2;
const stages: { id: Stage; label: string; sub: string }[] = [
  { id: 0, label: 'Dose', sub: 'Day 0' },
  { id: 1, label: 'Division 1', sub: 'Day 30' },
  { id: 2, label: 'Division 2', sub: 'Day 90' },
];

function statusFor(stage: Stage, persistent: boolean) {
  if (stage === 0) return { label: 'Edit delivered', tone: 'neutral' as const };
  if (persistent) {
    return stage === 1
      ? { label: 'Setting retained', tone: 'good' as const }
      : { label: 'Expression stable', tone: 'good' as const };
  }
  return stage === 1
    ? { label: 'Signal fading', tone: 'warn' as const }
    : { label: 'Effect lost', tone: 'bad' as const };
}

function toneClass(tone: 'neutral' | 'good' | 'warn' | 'bad') {
  switch (tone) {
    case 'good':
      return 'bg-[#EAF6EE] text-[#1F6F43] border-[#CFE6D8]';
    case 'warn':
      return 'bg-[#F7F3E6] text-[#7A6530] border-[#EAE1BF]';
    case 'bad':
      return 'bg-[#F6F1F0] text-[#8A5A52] border-[#EADDD9]';
    default:
      return 'bg-[#F2F5F4] text-[#4A4F53] border-[#DCE3E0]';
  }
}

function Lineage({
  persistent,
  stage,
}: {
  persistent: boolean;
  stage: Stage;
}) {
  // Node strength per generation
  const gen0 = 1;
  const gen1 = persistent ? 0.92 : 0.45;
  const gen2 = persistent ? 0.88 : 0.12;

  const node = (cx: number, cy: number, strength: number, visible: boolean, key: string) => {
    const fill = persistent
      ? `rgba(31, 111, 67, ${0.18 + strength * 0.72})`
      : `rgba(120, 128, 126, ${0.12 + strength * 0.55})`;
    const stroke = persistent ? 'rgba(31,111,67,0.55)' : 'rgba(120,128,126,0.45)';
    const glow = persistent ? 'rgba(168,230,190,0.75)' : 'rgba(210,216,214,0.6)';
    return (
      <g key={key} style={{ opacity: visible ? 1 : 0.18, transition: 'opacity 400ms ease' }}>
        <circle cx={cx} cy={cy} r="16" fill={glow} />
        <circle cx={cx} cy={cy} r="10.5" fill={fill} stroke={stroke} strokeWidth="1" />
        <circle cx={cx} cy={cy} r="2.5" fill={persistent ? '#D9F279' : '#D5DAD8'} />
      </g>
    );
  };

  const edge = (x1: number, y1: number, x2: number, y2: number, strength: number, visible: boolean, key: string) => {
    const stroke = persistent ? `rgba(31,111,67,${0.2 + strength * 0.55})` : `rgba(120,128,126,${0.15 + strength * 0.35})`;
    return (
      <line
        key={key}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
        style={{ opacity: visible ? 1 : 0.15, transition: 'opacity 400ms ease, stroke 400ms ease' }}
      />
    );
  };

  // Layout
  const x0 = 90, y0 = 120;
  const x1 = 240;
  const y1a = 70, y1b = 170;
  const x2 = 410;
  const y2a = 45, y2b = 95, y2c = 145, y2d = 195;

  return (
    <svg viewBox="0 0 500 240" className="w-full h-auto" role="img" aria-label={`${persistent ? 'Persistent' : 'Baseline'} approach lineage diagram`}>
      <defs>
        <linearGradient id={persistent ? 'lineG' : 'lineG2'} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={persistent ? '#A8E6BE' : '#D7DDDA'} stopOpacity="0.5" />
          <stop offset="100%" stopColor={persistent ? '#1F6F43' : '#A2AAA7'} stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* stage columns */}
      {[90, 240, 410].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={20} x2={x} y2={225} stroke="rgba(17,19,21,0.06)" strokeDasharray="4 6" />
          <text x={x} y={16} textAnchor="middle" fontSize="9" fill="#7A8084" style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>
            {['DOSE', 'DIVISION 1', 'DIVISION 2'][i]}
          </text>
        </g>
      ))}

      {/* edges */}
      {edge(x0 + 10, y0, x1 - 10, y1a, gen1, stage >= 1, 'e1')}
      {edge(x0 + 10, y0, x1 - 10, y1b, gen1, stage >= 1, 'e2')}
      {edge(x1 + 10, y1a, x2 - 10, y2a, gen2, stage >= 2, 'e3')}
      {edge(x1 + 10, y1a, x2 - 10, y2b, gen2, stage >= 2, 'e4')}
      {edge(x1 + 10, y1b, x2 - 10, y2c, gen2, stage >= 2, 'e5')}
      {edge(x1 + 10, y1b, x2 - 10, y2d, gen2, stage >= 2, 'e6')}

      {/* nodes */}
      {node(x0, y0, gen0, true, 'n0')}
      {node(x1, y1a, gen1, stage >= 1, 'n1a')}
      {node(x1, y1b, gen1, stage >= 1, 'n1b')}
      {node(x2, y2a, gen2, stage >= 2, 'n2a')}
      {node(x2, y2b, gen2, stage >= 2, 'n2b')}
      {node(x2, y2c, gen2, stage >= 2, 'n2c')}
      {node(x2, y2d, gen2, stage >= 2, 'n2d')}

      {/* annotation */}
      <text x="455" y={persistent ? 122 : 122} textAnchor="start" fontSize="10" fill={persistent ? '#1F6F43' : '#8A6A64'} style={{ fontFamily: 'JetBrains Mono, monospace' }}>
        {persistent ? (stage === 0 ? 'PRIMED' : stage === 1 ? 'HELD' : 'STABLE') : (stage === 0 ? 'PRIMED' : stage === 1 ? 'DILUTING' : 'LOST')}
      </text>
    </svg>
  );
}

export function DurabilitySection() {
  const [stage, setStage] = useState<Stage>(2);

  const baseStatus = statusFor(stage, false);
  const persStatus = statusFor(stage, true);

  const summary = useMemo(() => {
    if (stage === 0) return 'A single dose installs the epigenetic mark in the target cell population.';
    if (stage === 1) return 'After the first division, transient edits dilute. Helixa’s methylation signature is copied forward.';
    return 'By the second division, the baseline approach has faded. The programmed setting holds.';
  }, [stage]);

  return (
    <section id="durability" className="section-pad bg-[#F5F7F6] border-t border-b border-[rgba(17,19,21,0.08)]">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">Durability</p>
            <h2 className="display text-[clamp(40px,5.8vw,88px)] text-[#111315]">
              One dose.
              <span className="block text-[#5A5F63]">The setting holds.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-[17px] leading-[1.8] text-[#4A4F53] max-w-[520px]">
              Helixa installs a durable chromatin mark that persists through cell division. 
              The therapeutic effect is not a transient pulse—it’s a maintained setting.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Baseline */}
          <div className="bg-[#FAFBFB] border border-[rgba(17,19,21,0.1)] rounded-2xl overflow-hidden panel-shadow">
            <div className="px-6 md:px-7 py-5 border-b border-[rgba(17,19,21,0.08)] flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D7276] mb-2">Baseline approach</p>
                <h3 className="text-[20px] tracking-[-0.02em] font-medium text-[#111315]">Transient modulation</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#6D7276] max-w-[340px]">Expression returns to baseline as the edit dilutes through division.</p>
              </div>
              <span className={`shrink-0 font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-1.5 rounded-full border ${toneClass(baseStatus.tone)}`}>
                {baseStatus.label}
              </span>
            </div>
            <div className="p-4 md:p-6">
              <Lineage persistent={false} stage={stage} />
            </div>
            <div className="px-6 md:px-7 py-4 bg-[#F7F8F8] border-t border-[rgba(17,19,21,0.06)] flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A8084]">Expression retention</span>
              <span className="font-mono text-[18px] tracking-[-0.02em] text-[#6D7276]">
                {stage === 0 ? '100%' : stage === 1 ? '41%' : '9%'}
              </span>
            </div>
          </div>

          {/* Persistent */}
          <div className="bg-[#FAFBFB] border border-[rgba(31,111,67,0.18)] rounded-2xl overflow-hidden panel-shadow">
            <div className="px-6 md:px-7 py-5 border-b border-[rgba(17,19,21,0.08)] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#1F6F43]">Helixa approach</p>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D9F279]" />
                </div>
                <h3 className="text-[20px] tracking-[-0.02em] font-medium text-[#111315]">Durable epigenetic setting</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#6D7276] max-w-[340px]">The chromatin mark is maintained through mitosis, preserving the therapeutic state.</p>
              </div>
              <span className={`shrink-0 font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-1.5 rounded-full border ${toneClass(persStatus.tone)}`}>
                {persStatus.label}
              </span>
            </div>
            <div className="p-4 md:p-6">
              <Lineage persistent={true} stage={stage} />
            </div>
            <div className="px-6 md:px-7 py-4 bg-[#F3F8F5] border-t border-[rgba(31,111,67,0.1)] flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#5E7A6A]">Expression retention</span>
              <span className="font-mono text-[18px] tracking-[-0.02em] text-[#1F6F43]">
                {stage === 0 ? '100%' : stage === 1 ? '94%' : '91%'}
              </span>
            </div>
          </div>
        </div>

        {/* Timeline scrubber */}
        <div className="mt-6 bg-[#FAFBFB] border border-[rgba(17,19,21,0.1)] rounded-2xl p-6 md:p-7">
          <div className="flex flex-col lg:flex-row lg:items-end gap-8">
            <div className="lg:w-[320px] shrink-0">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D7276] mb-2">Timeline</p>
              <p className="text-[18px] tracking-[-0.02em] text-[#111315] font-medium mb-2">{stages[stage].label}</p>
              <p className="text-[14px] leading-relaxed text-[#5A5F63]">{summary}</p>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                {stages.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStage(s.id)}
                    className={`text-left transition-colors ${stage === s.id ? 'text-[#111315]' : 'text-[#8A9094] hover:text-[#5A5F63]'}`}
                    aria-pressed={stage === s.id}
                    aria-label={`Go to ${s.label}`}
                  >
                    <span className="block font-mono text-[10px] tracking-[0.1em] uppercase">{s.label}</span>
                    <span className="block font-mono text-[10px] mt-1 opacity-70">{s.sub}</span>
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={stage}
                onChange={(e) => setStage(Number(e.target.value) as Stage)}
                className="scrub-input"
                style={{ ['--fill' as string]: `${(stage / 2) * 100}%` }}
                aria-label="Timeline stage"
              />
              <div className="mt-4 flex items-center gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#6D7276]">
                  <span className="w-2 h-2 rounded-full bg-[#AAB5B0]" /> Baseline
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#6D7276]">
                  <span className="w-2 h-2 rounded-full bg-[#1F6F43]" /> Helixa
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
