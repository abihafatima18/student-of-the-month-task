import { ArrowRightIcon } from './Icons';
import { footerLinks } from '../data/content';

export function ManifestoFooter({ onOpenPartner }: { onOpenPartner: () => void }) {
  return (
    <footer id="manifesto" className="bg-[#111315] text-[#F4F6F5] relative overflow-hidden">
      {/* ambient glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,230,190,0.22)_0%,rgba(31,111,67,0.12)_35%,rgba(17,19,21,0)_72%)] blur-2xl" />
        <div className="absolute bottom-0 left-[10%] w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(31,111,67,0.18)_0%,rgba(17,19,21,0)_70%)] blur-2xl" />
      </div>

      <div className="container-shell px-6 md:px-10 xl:px-16 relative z-10">
        <div className="py-20 md:py-28 lg:py-32 border-b border-[rgba(244,246,245,0.1)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#A8B0AB] mb-8 flex items-center gap-4">
                <span className="w-7 h-px bg-[#A8E6BE]" />
                <span>The Helixa thesis</span>
              </p>
              <h2 className="display text-[clamp(42px,6.4vw,104px)] text-[#F4F6F5] max-w-[980px]">
                What if disease
                <span className="block text-[#A8B0AB]">is a setting,</span>
                <span className="block">not a sentence?</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pb-3">
              <p className="text-[17px] leading-[1.85] text-[#C7CFCA] max-w-[420px] mb-8">
                We believe the next generation of medicines won’t cut the genome—they’ll rewrite its instructions.
                Precisely. Durably. For the people who need it most.
              </p>
              <button onClick={onOpenPartner} className="inline-flex items-center gap-3 text-[14px] font-medium text-[#D9F279] hover:text-[#E7F59A] transition-colors group">
                <span>Partner with us</span>
                <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="py-14 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[rgba(244,246,245,0.1)]">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="text-[#F4F6F5]">
                <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M10 21c2.2-2.2 3.8-7.8 6-10s3.8 1.8 6 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M10 11c2.2 2.2 3.8 7.8 6 10s3.8-1.8 6 0" stroke="#A8E6BE" strokeWidth="1.4" strokeLinecap="round" />
                <circle cx="16" cy="16" r="1.5" fill="#D9F279" />
              </svg>
              <span className="text-[18px] font-semibold tracking-[-0.02em]">Helixa Bio</span>
            </div>
            <p className="text-[15px] leading-[1.8] text-[#AAB3AE] max-w-[340px]">
              Programmable epigenetic medicines.
              <span className="block">Basel, Switzerland · Boston, USA</span>
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map((group) => (
              <div key={group.heading}>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8D9691] mb-4">{group.heading}</p>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[14px] text-[#D5DCD8] hover:text-[#F4F6F5] transition-colors inline-flex items-center gap-2"
                        onClick={(e) => {
                          if (link.href.startsWith('#')) {
                            e.preventDefault();
                            const el = document.querySelector(link.href);
                            if (el) {
                              const top = el.getBoundingClientRect().top + window.scrollY - 84;
                              window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
                            }
                          }
                        }}
                        {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#7F8883]">
            © {new Date().getFullYear()} Helixa Bio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#7F8883]">For research & informational purposes</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
