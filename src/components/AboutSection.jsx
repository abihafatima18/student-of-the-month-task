export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-[rgba(244,243,239,0.1)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label mb-6 flex items-center gap-4">
              <span className="text-[#B87333]">03</span>
              <span className="inline-block w-6 h-px bg-[rgba(244,243,239,0.25)]"></span>
              <span>About</span>
            </p>
            <h2 className="display-title text-[clamp(38px,5.5vw,82px)] text-[#F4F3EF]">
              An instrument,
              <br />
              <span className="text-[#C5C7C9]">not a gadget.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 lg:pt-16">
            <div className="max-w-[680px]">
              <p className="text-[20px] sm:text-[24px] leading-[1.7] text-[#E6E5E1] mb-8 font-light" style={{ letterSpacing: '-0.01em' }}>
                NØRDE was founded on a simple refusal: that listening equipment should be disposable, 
                decorative, or designed to impress anyone but the person wearing it.
              </p>
              <div className="space-y-6 body-copy text-[#BDBCB8]">
                <p>
                  Monitor 01 is built like a studio instrument. Every component is chosen for acoustic purpose, 
                  mechanical integrity, and longevity. The chassis is machined, not molded. The driver is tuned for 
                  accuracy, not hype. The parts you touch most are the parts built to last longest.
                </p>
                <p>
                  We design for the quiet satisfaction of use: the click of a detent, the balance of clamp force, 
                  the absence of resonance, the honesty of a signal left alone. No software layers. No artificial 
                  character. Just sound, unfiltered.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-[rgba(244,243,239,0.1)] grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7E7E7B] mb-3">Built In</p>
                  <p className="text-[15px] text-[#DAD9D5] leading-relaxed">Zürich, Switzerland</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7E7E7B] mb-3">Philosophy</p>
                  <p className="text-[15px] text-[#DAD9D5] leading-relaxed">Longevity over novelty</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#7E7E7B] mb-3">Approach</p>
                  <p className="text-[15px] text-[#DAD9D5] leading-relaxed">Modular, serviceable, honest</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
