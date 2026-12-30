import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_GROUPS, type NavLeaf } from '../data/site';
import { scrollToSection } from '../hooks/useSmoothScroll';
import { useScrollProgress } from '../hooks/useScrollReveal';

interface NavbarProps {
  onOpenRoles: () => void;
  onOpenPartner: () => void;
}

export function Navbar({ onOpenRoles, onOpenPartner }: NavbarProps) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);

  const onProgress = useCallback((progress: number) => {
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
  }, []);
  useScrollProgress(onProgress);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleLeaf = (leaf: NavLeaf) => {
    setOpenGroup(null);
    setMobileOpen(false);
    if (leaf.action === 'roles') {
      onOpenRoles();
      return;
    }
    if (leaf.action === 'partner') {
      onOpenPartner();
      return;
    }
    scrollToSection(leaf.target);
  };

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenGroup(null), 160);
  };

  useEffect(() => cancelClose, []);

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300"
      style={{
        backgroundColor: scrolled || openGroup || mobileOpen ? 'rgba(250,251,251,0.9)' : 'rgba(250,251,251,0.72)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        boxShadow: scrolled ? '0 1px 0 rgba(17,19,21,0.1)' : 'none',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            setMobileOpen(false);
            setOpenGroup(null);
            if (activeLenisScrollTop()) window.scrollTo({ top: 0, behavior: 'smooth' });
            else window.scrollTo({ top: 0 });
          }}
          className="group flex items-center gap-2.5"
          aria-label="Helixa Bio, back to top"
        >
          <HelixMark />
          <span className="display text-[1.25rem] tracking-[-0.04em]">HELIXA</span>
          <span className="mono-num hidden text-[10px] text-[#1F6F43] sm:inline">BIO</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_GROUPS.map((group) => {
            const isOpen = openGroup === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenGroup(group.id);
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  aria-controls={`nav-panel-${group.id}`}
                  onClick={() => setOpenGroup(isOpen ? null : group.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault();
                      setOpenGroup(group.id);
                      requestAnimationFrame(() => {
                        document.getElementById(`nav-panel-${group.id}`)?.querySelector<HTMLElement>('a, button')?.focus();
                      });
                    }
                  }}
                  className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:bg-[#111315]/[0.04]"
                  style={{ color: isOpen ? '#1F6F43' : '#111315' }}
                >
                  {group.label}
                  <ChevronDown
                    size={13}
                    strokeWidth={1.8}
                    className="transition-transform duration-200"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>

                <div
                  id={`nav-panel-${group.id}`}
                  role="menu"
                  aria-label={`${group.label} menu`}
                  hidden={!isOpen}
                  className="absolute left-0 top-full w-[320px] pt-3"
                  onKeyDown={(event) => {
                    const items = Array.from(
                      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'),
                    );
                    const index = items.indexOf(document.activeElement as HTMLButtonElement);
                    if (event.key === 'ArrowDown') {
                      event.preventDefault();
                      items[(index + 1) % items.length]?.focus();
                    } else if (event.key === 'ArrowUp') {
                      event.preventDefault();
                      items[(index - 1 + items.length) % items.length]?.focus();
                    }
                  }}
                >
                  <div className="inspector-shadow overflow-hidden rounded-2xl border border-[#111315]/[0.12] bg-[#FAFBFB]/95 p-2 backdrop-blur-xl">
                    {group.items.map((leaf) => (
                      <button
                        key={leaf.label}
                        type="button"
                        role="menuitem"
                        onClick={() => handleLeaf(leaf)}
                        className="group/item flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors hover:bg-[#A8E6BE]/25"
                      >
                        <span>
                          <span className="block text-[13px] font-semibold text-[#111315]">{leaf.label}</span>
                          <span className="mt-1 block text-[12px] leading-snug text-[#111315]/55">
                            {leaf.description}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="mt-0.5 shrink-0 text-[#1F6F43] transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onOpenRoles}
            className="rounded-full px-4 py-2.5 text-[13px] font-medium text-[#111315]/75 transition-colors hover:bg-[#111315]/[0.04] hover:text-[#111315]"
          >
            Open roles
          </button>
          <button
            type="button"
            onClick={onOpenPartner}
            className="inline-flex items-center gap-2 rounded-full border border-[#111315] bg-[#D9F279] px-5 py-2.5 text-[13px] font-semibold text-[#111315] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Partner with us
            <ArrowUpRight size={14} strokeWidth={2} />
          </button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111315]/[0.14] lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div
        ref={barRef}
        aria-hidden="true"
        className="h-[2px] origin-left bg-[#1F6F43]"
        style={{ transform: 'scaleX(0)' }}
      />

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-[#111315]/[0.12] bg-[#FAFBFB]/98 px-5 pb-8 pt-3 lg:hidden"
        >
          {NAV_GROUPS.map((group) => {
            const open = mobileGroup === group.id;
            return (
              <div key={group.id} className="border-b border-[#111315]/[0.1]">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setMobileGroup(open ? null : group.id)}
                  className="flex w-full items-center justify-between py-4 text-left text-[15px] font-semibold"
                >
                  {group.label}
                  <ChevronDown
                    size={15}
                    className="transition-transform duration-200"
                    style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>
                {open && (
                  <div className="space-y-1 pb-4">
                    {group.items.map((leaf) => (
                      <button
                        key={leaf.label}
                        type="button"
                        onClick={() => handleLeaf(leaf)}
                        className="block w-full rounded-xl px-3 py-2.5 text-left hover:bg-[#A8E6BE]/25"
                      >
                        <span className="block text-[13px] font-semibold">{leaf.label}</span>
                        <span className="mt-0.5 block text-[12px] text-[#111315]/55">{leaf.description}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRoles();
              }}
              className="rounded-full border border-[#111315]/[0.16] px-4 py-3 text-[13px] font-medium"
            >
              Open roles
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPartner();
              }}
              className="rounded-full border border-[#111315] bg-[#D9F279] px-4 py-3 text-[13px] font-semibold"
            >
              Partner with us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function activeLenisScrollTop() {
  return typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HelixMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="7" fill="#111315" />
      <path d="M7 5.5C7 9 17 9 17 12.5C17 16 7 16 7 19" stroke="#A8E6BE" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M17 5.5C17 9 7 9 7 12.5C7 16 17 16 17 19" stroke="#D9F279" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.7 8H15.3M8.7 16H15.3" stroke="#FAFBFB" strokeOpacity="0.55" strokeWidth="1" />
    </svg>
  );
}
