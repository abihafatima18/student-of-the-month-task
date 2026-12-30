import { Drawer } from './Drawer';
import { roles } from '../data/content';
import { ArrowRightIcon } from './Icons';

export function RolesDrawer({ open, onClose, onOpenPartner }: { open: boolean; onClose: () => void; onOpenPartner: () => void }) {
  return (
    <Drawer open={open} onClose={onClose} eyebrow="Team" title="Open roles">
      <p className="text-[16px] leading-[1.8] text-[#4A4F53] mb-8 max-w-[480px]">
        We’re a small team of scientists, engineers, and builders working on a new class of genetic medicines.
        If you care about rigor and real patient impact, we’d like to hear from you.
      </p>

      <div className="border-t border-[rgba(17,19,21,0.1)]">
        {roles.map((role) => (
          <a
            key={role.title}
            href={`mailto:careers@helixa.bio?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
            className="flex items-start justify-between gap-6 py-5 border-b border-[rgba(17,19,21,0.1)] group"
          >
            <div>
              <p className="text-[17px] tracking-[-0.01em] text-[#111315] group-hover:text-[#1F6F43] transition-colors">{role.title}</p>
              <p className="mt-1.5 font-mono text-[10px] tracking-[0.1em] uppercase text-[#6D7276]">
                {role.location} <span className="mx-2 text-[#C2C8C5]">/</span> {role.type}
              </p>
            </div>
            <span className="mt-1 text-[#6D7276] group-hover:text-[#1F6F43] group-hover:translate-x-1 transition-all">
              <ArrowRightIcon />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-10 p-6 bg-[#F3F6F4] rounded-xl border border-[rgba(17,19,21,0.08)]">
        <p className="text-[15px] font-medium text-[#111315] mb-2">No perfect match?</p>
        <p className="text-[14px] leading-[1.75] text-[#5A5F63] mb-5">
          We’re always looking for exceptional people. Send a note and tell us what you want to build.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="mailto:careers@helixa.bio?subject=General%20Application" className="pill-cta !py-3 !px-5 !text-[13px]">
            Send a general application
          </a>
          <button onClick={() => { onClose(); onOpenPartner(); }} className="ghost-btn !py-3 !px-5 !text-[13px]">
            Partner with us
          </button>
        </div>
      </div>
    </Drawer>
  );
}
