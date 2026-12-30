import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const GROUPS = [
  {
    title: 'Acoustic Architecture',
    rows: [
      ['Transducer', '45mm custom titanium diaphragm'],
      ['Frequency Response', '8 Hz – 42 kHz'],
      ['Impedance', '32 Ω @ 1 kHz'],
      ['Sensitivity', '102 dB SPL / 1 Vrms'],
      ['Total Harmonic Distortion', '0.03% @ 1 kHz / 94 dB'],
      ['Acoustic Design', 'Open-back, low-resonance chamber'],
    ],
  },
  {
    title: 'Mechanical & Materials',
    rows: [
      ['Headband Core', '6061-T6 aluminum, brushed'],
      ['Earcup Housing', 'Machined aluminum, anodized matte'],
      ['Clamping Force', '3.0 N calibrated'],
      ['Attenuation', '24-step detent rotary control'],
      ['Ear Cushions', 'Replaceable memory foam, matte leatherette'],
      ['Mass', '318 g (excluding cable)'],
    ],
  },
  {
    title: 'Serviceability & Connectivity',
    rows: [
      ['Architecture', 'Modular, tool-serviceable assembly'],
      ['Field-Replaceable', 'Earpads, headband pad, cable, driver modules'],
      ['Connection', 'Dual 3.5 mm locking connectors'],
      ['Included Termination', '4.4 mm balanced & 6.35 mm adapters'],
      ['Cable', '2.5 m oxygen-free copper, braided'],
      ['Origin', 'Assembled in Zürich, Switzerland'],
    ],
  },
];

export default function SpecsDrawer({ open, onClose }) {
  const panelRef = useRef(null);
  const backdropRef = useRef(null);
  const closeBtnRef = useRef(null);

  useGSAP(() => {
    if (open) {
      gsap.set([backdropRef.current, panelRef.current], { display: 'block' });
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      gsap.fromTo(panelRef.current, { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: 'power3.out' });
      closeBtnRef.current?.focus();
    } else {
      gsap.to(panelRef.current, {
        xPercent: 100,
        duration: 0.45,
        ease: 'power3.in',
        onComplete: () => gsap.set([backdropRef.current, panelRef.current], { display: 'none' }),
      });
      gsap.to(backdropRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' });
    }
  }, { dependencies: [open] });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-[rgba(0,0,0,0.72)] backdrop-blur-[2px]"
        style={{ display: 'none' }}
        aria-hidden="true"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Technical specifications"
        className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[560px] bg-[#0D0D10] border-l border-[rgba(244,243,239,0.14)] flex flex-col"
        style={{ display: 'none' }}
      >
        <div className="px-8 sm:px-10 py-7 border-b border-[rgba(244,243,239,0.12)] flex items-start justify-between gap-6">
          <div>
            <p className="section-label mb-2">NØRDE / M-01</p>
            <h2 className="text-[26px] font-medium tracking-[-0.02em] text-[#F4F3EF]">
              Technical Specifications
            </h2>
            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7E7E7B] mt-2">
              Reference Document &nbsp;·&nbsp; Read Only
            </p>
          </div>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label="Close specifications"
            className="w-10 h-10 border border-[rgba(244,243,239,0.2)] flex items-center justify-center text-[#F4F3EF] hover:border-[#B87333] hover:text-[#B87333] transition-colors shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 sm:px-10 py-10">
          {GROUPS.map((group, i) => (
            <div key={group.title} className={i > 0 ? 'mt-12' : ''}>
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#B87333]">
                  0{i + 1}
                </span>
                <h3 className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#A8A7A3]">
                  {group.title}
                </h3>
              </div>
              <div className="border-t border-[rgba(244,243,239,0.1)]">
                {group.rows.map(([key, val]) => (
                  <div key={key} className="spec-row">
                    <span className="spec-key">{key}</span>
                    <span className="spec-val">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-12 pt-6 border-t border-[rgba(244,243,239,0.1)] flex items-center justify-between gap-4">
            <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#6F6F6D]">
              Specifications subject to revision
            </span>
            <a
              href="#contact"
              onClick={onClose}
              className="btn-line text-[10px] shrink-0"
            >
              <span>Inquiries</span>
              <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
