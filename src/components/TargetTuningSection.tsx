import { useMemo, useState } from 'react';
import { tuningTargets } from '../data/content';

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function Ring({ value, color, soft, label }: { value: number; color: string; soft: string; label: string }) {
  const size = 220;
  const c = size / 2;
  const rings = [92, 74, 56, 38];
  const active = clamp(value / 2, 0, 1); // 0..2.0 => 0..1

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[260px] mx-auto" aria-label={`${label} tuning ring`}>
      <defs>
        <radialGradient id={`rg-${label}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={soft} stopOpacity="0.9" />
          <stop offset="100%" stopColor={soft} stopOpacity="0.15" />
        </radialGradient>
      </defs>
      <circle cx={c} cy={c} r="102" fill={`url(#rg-${label})`} />
      {rings.map((r, i) => {
        const threshold = (i + 1) / rings.length;
        const on = active >= 1 - threshold + 0.05;
        return (
          <circle
            key={r}
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke={on ? color : 'rgba(17,19,21,0.12)'}
            strokeWidth={on ? 2.2 : 1}
            opacity={on ? 0.9 - i * 0.08 : 1}
          />
        );
      })}
      {/* activity arc */}
      <circle cx={c} cy={c} r="83" fill="none" stroke="rgba(17,19,21,0.06)" strokeWidth="10" />
      <circle
        cx={c}
        cy={c}
        r="83"
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${2 * Math.PI * 83}`}
        strokeDashoffset={`${2 * Math.PI * 83 * (1 - active)}`}
        transform={`rotate(-90 ${c} ${c})`}
        style={{ transition: 'stroke-dashoffset 280ms ease, stroke 280ms ease' }}
      />
      {/* core */}
      <circle cx={c} cy={c} r="24" fill="#FAFBFB" stroke="rgba(17,19,21,0.14)" />
      <circle cx={c} cy={c} r="5" fill={value > 1.05 ? '#D9F279' : value < 0.95 ? '#A8E6BE' : '#DDE5E1'} stroke={color} strokeWidth="1" />
      {/* ticks */}
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const inner = 96;
        const outer = i % 6 === 0 ? 106 : 101;
        return (
          <line
            key={i}
            x1={c + Math.cos(a) * inner}
            y1={c + Math.sin(a) * inner}
            x2={c + Math.cos(a) * outer}
            y2={c + Math.sin(a) * outer}
            stroke={i % 6 === 0 ? 'rgba(17,19,21,0.35)' : 'rgba(17,19,21,0.16)'}
            strokeWidth={i % 6 === 0 ? 1.2 : 1}
          />
        );
      })}
    </svg>
  );
}

export function TargetTuningSection() {
  const [master, setMaster] = useState(1.0);
  const [values, setValues] = useState<number[]>(tuningTargets.map((t) => t.base));
  const [linked, setLinked] = useState(true);

  const applyMaster = (next: number) => {
    const m = clamp(next, 0, 2);
    setMaster(m);
    if (linked) {
      setValues(tuningTargets.map((t) => clamp(Number((t.base * m).toFixed(2)), 0, 2)));
    }
  };

  const setSingle = (index: number, next: number) => {
    setValues((prev) => {
      const copy = [...prev];
      copy[index] = clamp(Number(next.toFixed(2)), 0, 2);
      return copy;
    });
  };

  const average = useMemo(() => values.reduce((a, b) => a + b, 0) / values.length, [values]);

  return (
    <section id="science" className="section-pad bg-[#FAFBFB] border-t border-[rgba(17,19,21,0.08)]">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">Multi-target tuning</p>
            <h2 className="display text-[clamp(40px,5.8vw,88px)] text-[#111315]">
              Many genes.
              <span className="block text-[#5A5F63]">One medicine.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-[17px] leading-[1.8] text-[#4A4F53] max-w-[520px]">
              Complex disease is rarely driven by a single gene. Helixa programs coordinated expression changes
              across multiple loci—tuned to the therapeutic window, not a blunt on/off switch.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-[rgba(17,19,21,0.1)] bg-[#FCFDFC] rounded-2xl overflow-hidden panel-shadow">
          {tuningTargets.map((target, i) => {
            const v = values[i];
            return (
              <div key={target.id} className={`p-6 md:p-7 lg:p-8 ${i < tuningTargets.length - 1 ? 'md:border-r border-b md:border-b-0 border-[rgba(17,19,21,0.1)]' : ''}`}>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D7276] mb-2">Target 0{i + 1}</p>
                    <h3 className="text-[22px] tracking-[-0.02em] font-medium text-[#111315]">{target.label}</h3>
                    <p className="mt-1 text-[13px] text-[#6D7276]">{target.sub}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[28px] tracking-[-0.03em] text-[#111315]">{v.toFixed(1)}<span className="text-[#6D7276]">x</span></p>
                    <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6D7276] mt-1">Expression</p>
                  </div>
                </div>

                <div className="relative my-6">
                  <Ring value={v} color={target.color} soft={target.soft} label={target.label} />
                  <div className="absolute left-1 top-2 bottom-2 flex flex-col justify-between pointer-events-none">
                    {[2.0, 1.5, 1.0, 0.5, 0].map((tick) => (
                      <span key={tick} className="font-mono text-[9px] text-[#8A9094] leading-none">
                        {tick.toFixed(1)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[rgba(17,19,21,0.08)]">
                  <div className="flex items-center justify-between mb-3">
                    <label htmlFor={`tune-${target.id}`} className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6D7276]">
                      Fine tune
                    </label>
                    <span className="font-mono text-[11px] text-[#1F6F43]">{v < 0.95 ? 'suppressed' : v > 1.05 ? 'upregulated' : 'baseline'}</span>
                  </div>
                  <input
                    id={`tune-${target.id}`}
                    className="scrub-input"
                    type="range"
                    min={0}
                    max={2}
                    step={0.1}
                    value={v}
                    style={{ ['--fill' as string]: `${(v / 2) * 100}%` }}
                    onChange={(e) => {
                      setLinked(false);
                      setSingle(i, parseFloat(e.target.value));
                    }}
                    aria-label={`Tune ${target.label} expression`}
                  />
                  <div className="flex justify-between mt-2 font-mono text-[9px] tracking-[0.06em] text-[#8A9094]">
                    <span>0.0x</span>
                    <span>1.0x</span>
                    <span>2.0x</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Master control */}
        <div className="mt-6 bg-[#F3F6F4] border border-[rgba(17,19,21,0.1)] rounded-2xl p-6 md:p-7 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
          <div className="lg:w-[280px] shrink-0">
            <div className="flex items-center gap-3 mb-2">
              <p className="text-[15px] font-medium tracking-[-0.01em] text-[#111315]">Coordinated dose profile</p>
              <button
                className={`font-mono text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-full border transition-colors ${
                  linked ? 'bg-[#D9F279] border-[#C8DE62] text-[#111315]' : 'bg-transparent border-[rgba(17,19,21,0.2)] text-[#6D7276]'
                }`}
                onClick={() => {
                  const next = !linked;
                  setLinked(next);
                  if (next) applyMaster(master);
                }}
                aria-pressed={linked}
                aria-label="Link all targets to master control"
              >
                {linked ? 'Linked' : 'Unlinked'}
              </button>
            </div>
            <p className="text-[13px] leading-relaxed text-[#5A5F63]">
              Adjust the master profile to scale all targets together, or fine-tune each locus independently.
            </p>
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6D7276]">Master multiplier</span>
              <span className="font-mono text-[14px] text-[#111315]">{master.toFixed(1)}x</span>
            </div>
            <input
              className="scrub-input"
              type="range"
              min={0}
              max={2}
              step={0.1}
              value={master}
              style={{ ['--fill' as string]: `${(master / 2) * 100}%` }}
              onChange={(e) => applyMaster(parseFloat(e.target.value))}
              aria-label="Master tuning multiplier"
            />
            <div className="flex justify-between mt-2 font-mono text-[9px] tracking-[0.06em] text-[#8A9094]">
              <span>0.0x</span><span>0.5x</span><span>1.0x</span><span>1.5x</span><span>2.0x</span>
            </div>
          </div>

          <div className="lg:w-[180px] shrink-0 lg:text-right">
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6D7276] mb-1">Mean output</p>
            <p className="font-mono text-[30px] tracking-[-0.03em] text-[#111315]">{average.toFixed(2)}<span className="text-[#6D7276]">x</span></p>
            <p className="text-[12px] text-[#6D7276] mt-1">across 3 loci</p>
          </div>
        </div>
      </div>
    </section>
  );
}
