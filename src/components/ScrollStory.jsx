export default function ScrollStory() {
  return (
    <div id="instrument" className="relative z-10">
      {/* Chapter 01: Physical Control */}
      <section className="min-h-[120svh] flex items-center px-6 sm:px-10 lg:px-16 py-24">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 lg:col-start-1">
            <p className="section-label mb-6 flex items-center gap-4">
              <span className="text-[#B87333]">01</span>
              <span className="inline-block w-6 h-px bg-[rgba(244,243,239,0.25)]"></span>
              <span>Physical Control</span>
            </p>
            <h2 className="display-title text-[clamp(40px,6.5vw,96px)] text-[#F4F3EF] mb-8">
              <span className="block">Tuned by</span>
              <span className="block text-[#C5C7C9]">hand.</span>
            </h2>
            <p className="body-copy max-w-[440px] mb-10">
              Control should feel deliberate. The M-01 uses a machined detent dial and a calibrated
              clamping system so every adjustment lands with intent—no guesswork, no drift.
            </p>

            <div className="space-y-0 border-t border-[rgba(244,243,239,0.12)] max-w-[480px]">
              <div className="spec-row">
                <span className="spec-key">Attenuation Dial</span>
                <span className="spec-val">24-step detent, machined aluminum</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Clamping Force</span>
                <span className="spec-val">3.0 N calibrated spring mechanism</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Headband Core</span>
                <span className="spec-val">6061-T6 aluminum, brushed finish</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Interface</span>
                <span className="spec-val">Tactile, mechanical, zero menus</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-6 lg:col-start-7">
            {/* Space reserved for the 3D model (pinned canvas sits behind) */}
            <div className="h-full min-h-[320px] flex items-end justify-end">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#6F6F6D] max-w-[220px] leading-relaxed text-right">
                Every mechanical interface is designed to be felt, not just seen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 02: Zero Resonance */}
      <section className="min-h-[120svh] flex items-center px-6 sm:px-10 lg:px-16 py-24">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="section-label mb-6 flex items-center gap-4">
              <span className="text-[#B87333]">02</span>
              <span className="inline-block w-6 h-px bg-[rgba(244,243,239,0.25)]"></span>
              <span>Zero Resonance</span>
            </p>
            <h2 className="display-title text-[clamp(40px,6.5vw,96px)] text-[#F4F3EF] mb-8">
              <span className="block">Nothing</span>
              <span className="block text-[#C5C7C9]">added.</span>
            </h2>
            <p className="body-copy max-w-[440px] mb-10">
              The acoustic chamber is stripped of decoration and tuned for restraint. 
              A custom titanium driver delivers the signal with brutal honesty—so what you hear is the work, not the hardware.
            </p>

            <div className="space-y-0 border-t border-[rgba(244,243,239,0.12)] max-w-[480px]">
              <div className="spec-row">
                <span className="spec-key">Driver</span>
                <span className="spec-val">45mm custom titanium diaphragm</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Distortion</span>
                <span className="spec-val">0.03% THD @ 1 kHz / 94 dB</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Construction</span>
                <span className="spec-val">Open acoustic architecture, low resonance</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Serviceability</span>
                <span className="spec-val">Modular assembly, user-replaceable components</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 lg:col-start-1 lg:row-start-1 items-end">
            <div className="border-l border-[#B87333] pl-5 py-1">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A8A7A3] mb-2">
                Design Principle
              </p>
              <p className="text-[15px] leading-relaxed text-[#D6D5D1] max-w-[280px]">
                When a tool disappears, only the work remains.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
