import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon, CloseIcon, HelixaMark, MenuIcon } from './Icons';
import { navDropdowns } from '../data/content';

type Props = {
  onOpenRoles: () => void;
  onOpenPartner: () => void;
};

export function Navbar({ onOpenRoles, onOpenPartner }: Props) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const goTo = (href: string) => {
    const el = document.querySelector(href);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const handleNav = (href: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (href === '#roles') {
      onOpenRoles();
      return;
    }
    goTo(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#FAFBFB]/92 backdrop-blur-md border-b border-[rgba(17,19,21,0.08)]' : 'bg-transparent'
      }`}
    >
      <nav ref={navRef} className="container-shell px-6 md:px-10 xl:px-16 h-[76px] flex items-center justify-between" aria-label="Primary">
        <a
          href="#top"
          className="flex items-center gap-3 text-[#111315] hover:opacity-80 transition-opacity"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Helixa Bio home"
        >
          <HelixaMark className="text-[#111315]" />
          <span className="text-[15px] font-semibold tracking-[-0.02em]">Helixa</span>
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D7276] mt-[2px]">Bio</span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navDropdowns.map((menu) => {
            const isOpen = openMenu === menu.label;
            return (
              <div key={menu.label} className="relative">
                <button
                  className="dropdown-trigger flex items-center gap-2 px-4 py-2 text-[14px] text-[#2C3135] hover:text-[#111315] transition-colors rounded-md"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  aria-controls={`menu-${menu.label}`}
                  onClick={() => setOpenMenu(isOpen ? null : menu.label)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setOpenMenu(menu.label);
                    }
                  }}
                >
                  <span>{menu.label}</span>
                  <ChevronDownIcon className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div
                    id={`menu-${menu.label}`}
                    className="absolute top-[calc(100%+14px)] left-1/2 -translate-x-1/2 w-[280px] bg-[#FAFBFB] border border-[rgba(17,19,21,0.1)] rounded-xl p-2 panel-shadow"
                    role="menu"
                    aria-label={menu.label}
                  >
                    {menu.items.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        className="block px-4 py-3 rounded-lg hover:bg-[#F0F4F2] transition-colors"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav(item.href);
                        }}
                      >
                        <span className="block text-[14px] text-[#111315] tracking-[-0.01em]">{item.label}</span>
                        {item.note && <span className="block mt-1 text-[12px] text-[#6D7276]">{item.note}</span>}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <button
            className="nav-link text-[14px] text-[#3A3F43] hover:text-[#111315] transition-colors"
            onClick={onOpenRoles}
          >
            Open roles
          </button>
          <button className="pill-cta !py-3 !px-5 !text-[13px]" onClick={onOpenPartner}>
            <span>Partner with us</span>
          </button>
        </div>

        <button
          className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-[#111315]"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-nav" className="lg:hidden border-t border-[rgba(17,19,21,0.08)] bg-[#FAFBFB]/98 backdrop-blur-md">
          <div className="px-6 py-5 space-y-5 max-h-[calc(100svh-76px)] overflow-y-auto">
            {navDropdowns.map((menu) => (
              <div key={menu.label}>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D7276] mb-2">{menu.label}</p>
                <div className="space-y-1">
                  {menu.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block py-2 text-[15px] text-[#1C1F22]"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.href);
                      }}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-4 border-t border-[rgba(17,19,21,0.08)] flex flex-col gap-3">
              <button className="ghost-btn justify-center" onClick={() => { setMobileOpen(false); onOpenRoles(); }}>Open roles</button>
              <button className="pill-cta justify-center" onClick={() => { setMobileOpen(false); onOpenPartner(); }}>Partner with us</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
