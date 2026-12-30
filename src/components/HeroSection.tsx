import { useState } from 'react';
import { MolecularCanvas } from './MolecularCanvas';
import { targets } from '../data/content';
import { ArrowRightIcon } from './Icons';

export function HeroSection() {
  const [active, setActive] = useState(0);
  const t = targets[active];

  return (
    <section id="top" className="relative min-h-[100svh] pt-[112px] md:pt-[128px] pb-10 md:pb-16 overflow-hidden bg-[#FAFBFB]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <MolecularCanvas />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFBFB] via-[#FAFBFB]/85 to-[#FAFBFB]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAFBFB] via-transparent to-[#FAFBFB]/40" />
      </div>

      <div className="container-shell px-6 md:px-10 xl:px-16 relative z-10" data-reveal>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-8 items-end min-h-[calc(100svh-170px)]">
          <div className="xl:col-span-7 max-w-[820px]">
            <p className="eyebrow mb-8">Programmable Epigenetic Medicines</p>
            <h1 className="display text-[clamp(46px,7.6vw,112px)] text-[#111315] max-w-[860px]">
              Tune the genes
              <span className="block text-[#5A5F63]">that matter.</span>
            </h1>
            <p className="mt-8 text-[17px] md:text-[19px] leading-[1.75] text-[#4A4F53] max-w-[600px] tracking-[-0.01em]">
              Helixa writes precise epigenetic instructions that dial gene expression up or down—without cutting DNA.
              Multiple targets, one medicine, built to hold after a single dose.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#science"
                className="pill-cta"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#science')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                <span>Read the science</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-6 pl-1">
                <div className="font-mono text-[11px] tracking-[0.08em] text-[#6D7276]">
                  <span className="text-[#1F6F43]">3</span> targets / 1 construct
                </div>
                <div className="hidden sm:block w-px h-4 bg-[rgba(17,19,21,0.14)]" />
                <div className="hidden sm:block font-mono text-[11px] tracking-[0.08em] text-[#6D7276]">
                  no double-strand breaks
                </div>
              </div>
            </div>

            <div className="mt-16 md:mt-24 grid grid-cols-3 gap-6 max-w-[560px] pt-8 border-t border-[rgba(17,19,21,0.1)]">
              <div>
                <p className="font-mono text-[28px] md:text-[34px] tracking-[-0.03em] text-[#111315]">3<span className="text-[#1F6F43]">×</span></p>
                <p className="mt-2 text-[12px] leading-relaxed text-[#6D7276]">genes tuned in a single dose</p>
              </div>
              <div>
                <p className="font-mono text-[28px] md:text-[34px] tracking-[-0.03em] text-[#111315]">0</p>
                <p className="mt-2 text-[12px] leading-relaxed text-[#6D7276]">double-strand DNA breaks</p>
              </div>
              <div>
                <p className="font-mono text-[28px] md:text-[34px] tracking-[-0.03em] text-[#111315]">180<span className="text-[18px] text-[#6D7276]">d</span></p>
                <p className="mt-2 text-[12px] leading-relaxed text-[#6D7276]">durable expression observed</p>
              </div>
            </div>
          </div>

          <div className="xl:col-span-5 xl:justify-self-end w-full max-w-[520px]">
            <div className="bg-[#FCFDFC]/88 backdrop-blur-sm border border-[rgba(17,19,21,0.1)] rounded-2xl panel-shadow overflow-hidden">
              <div className="px-6 py-5 border-b border-[rgba(17,19,21,0.08)] flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D7276] mb-2">Gene / Target Inspector</p>
                  <p className="text-[15px] font-medium tracking-[-0.01em] text-[#111315]">Preclinical expression modulation</p>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#F0F6F2] border border-[rgba(31,111,67,0.12)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F6F43] animate-pulse" />
                  <span className="font-mono text-[9px] tracking-[0.1em] uppercase text-[#1F6F43]">Live model</span>
                </div>
              </div>

              <div className="p-3">
                <div className="space-y-1" role="tablist" aria-label="Targets">
                  {targets.map((item, i) => {
                    const isActive = i === active;
                    return (
                      <button
                        key={item.id}
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`target-panel-${item.id}`}
                        id={`target-tab-${item.id}`}
                        className={`inspector-row w-full text-left px-4 py-4 rounded-xl transition-all duration-200 border ${
                          isActive
                            ? 'bg-[#F3F8F5] border-[rgba(31,111,67,0.18)]'
                            : 'bg-transparent border-transparent hover:bg-[#F7F9F8]'
                        }`}
                        onClick={() => setActive(i)}
                      >
                        <div className="flex items-center justify-between gap-4 mb-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={`font-mono text-[10px] tracking-[0.1em] ${isActive ? 'text-[#1F6F43]' : 'text-[#8A9094]'}`}>
                              0{i + 1}
                            </span>
                            <span className="text-[14px] font-medium text-[#111315] tracking-[-0.01em]">{item.name}</span>
                            <span className="font-mono text-[11px] text-[#6D7276]">{item.gene}</span>
                          </div>
                          <span className={`font-mono text-[12px] tracking-[-0.01em] ${item.direction === 'down' ? 'text-[#1F6F43]' : 'text-[#1F6F43]'}`}>
                            {item.change}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#8A9094] w-10 shrink-0">Before</span>
                            <div className="flex-1 h-[6px] bg-[#E7EBE9] rounded-full overflow-hidden">
                              <div className="h-full bg-[#AAB5B0] rounded-full transition-all duration-500" style={{ width: `${item.before}%` }} />
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#6D7276] w-10 shrink-0">After</span>
                            <div className="flex-1 h-[6px] bg-[#E7EBE9] rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{ width: `${item.after}%`, background: isActive ? '#1F6F43' : '#7FAE93' }}
                              />
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                id={`target-panel-${t.id}`}
                role="tabpanel"
                aria-labelledby={`target-tab-${t.id}`}
                className="px-6 py-5 bg-[#F6F9F7] border-t border-[rgba(17,19,21,0.08)]"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6D7276] mb-1.5">Context</p>
                    <p className="text-[14px] text-[#2C3135]">{t.context}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6D7276] mb-1.5">Readout</p>
                    <p className="font-mono text-[14px] text-[#1F6F43]">{t.change} expression</p>
                  </div>
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-[#5A5F63] max-w-[380px]">{t.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


