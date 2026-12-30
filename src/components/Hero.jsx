export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-end" id="top">
      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 pb-16 sm:pb-20 pt-32">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-[720px]">
            <p className="section-label mb-8 flex items-center gap-4">
              <span className="inline-block w-8 h-px bg-[#B87333]"></span>
              <span>NØRDE / Monitor 01 &nbsp;·&nbsp; M-01</span>
            </p>
            <h1 className="display-title text-[clamp(52px,9.5vw,148px)] text-[#F4F3EF]">
              <span className="block">Sound,</span>
              <span className="block text-[#C5C7C9]">Unfiltered.</span>
            </h1>
            <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-10 max-w-[680px]">
              <p className="body-copy max-w-[380px] text-[15px] sm:text-[16px] text-[#BDBCB8]">
                A reference monitor built for the act of listening. 
                Machined metal, serviceable parts, and nothing between you and the signal.
              </p>
              <div className="flex items-center gap-5 self-start sm:self-auto">
                <div className="scroll-line" aria-hidden="true"></div>
                <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A8A87]">
                  Scroll to inspect
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom meta bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto border-t border-[rgba(244,243,239,0.1)] py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7E7E7B]">
            <span>45mm Titanium Driver</span>
            <span className="hidden sm:inline text-[#3A3A3C]">/</span>
            <span>0.03% THD</span>
            <span className="hidden sm:inline text-[#3A3A3C]">/</span>
            <span>6061-T6 Aluminum</span>
          </div>
          <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#7E7E7B]">
            Zürich, CH
          </span>
        </div>
      </div>
    </section>
  );
}
