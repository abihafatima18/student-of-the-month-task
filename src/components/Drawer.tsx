import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons';

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow: string;
  children: React.ReactNode;
  widthClass?: string;
};

export function Drawer({ open, onClose, title, eyebrow, children, widthClass = 'max-w-[620px]' }: Props) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const root = panelRef.current;
        if (!root) return;
        const focusables = root.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const list = Array.from(focusables).filter((el) => !el.hasAttribute('disabled'));
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[80] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-[#111315]/28 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`absolute top-0 right-0 bottom-0 w-full ${widthClass} bg-[#FAFBFB] border-l border-[rgba(17,19,21,0.1)] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
      >
        <div className="px-6 md:px-8 py-6 border-b border-[rgba(17,19,21,0.08)] flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D7276] mb-2">{eyebrow}</p>
            <h2 className="text-[28px] md:text-[34px] tracking-[-0.03em] font-medium text-[#111315] leading-[1.1]">{title}</h2>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            className="drawer-close w-10 h-10 rounded-full border border-[rgba(17,19,21,0.16)] flex items-center justify-center text-[#111315] hover:border-[rgba(17,19,21,0.4)] hover:bg-[#F3F5F4] transition-colors shrink-0"
            aria-label="Close dialog"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 md:px-8 py-8">{children}</div>
      </div>
    </div>
  );
}
