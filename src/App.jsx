import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Preloader from './components/Preloader.jsx';
import HeadphoneScene from './components/HeadphoneScene.jsx';
import Hero from './components/Hero.jsx';
import ScrollStory from './components/ScrollStory.jsx';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import SpecsDrawer from './components/SpecsDrawer.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(false);
  const scrollRef = useRef(0);
  const mainRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const lenisRef = useRef(null);

  const handleLoaded = useCallback(() => setLoaded(true), []);
  const closeSpecs = useCallback(() => setSpecsOpen(false), []);

  // Lenis smooth scroll synced to GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause scroll during preloader / drawer
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (!loaded || specsOpen) {
      lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loaded, specsOpen]);

  // Scroll-driven 3D progress & canvas visibility (cleaned up with useGSAP)
  useGSAP(() => {
    if (!loaded) return;

    const stage = document.getElementById('instrument-stage');

    ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrollRef.current = self.progress;
      },
    });

    // Reveal the 3D canvas once the preloader completes
    gsap.fromTo(canvasWrapRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' });

    // Fade the 3D canvas out gently as About enters
    gsap.to(canvasWrapRef.current, {
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#about',
        start: 'top 85%',
        end: 'top 35%',
        scrub: true,
      },
    });

    // Subtle section reveal animations
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    ScrollTrigger.refresh();
  }, { dependencies: [loaded], scope: mainRef });

  const goTo = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {!loaded && <Preloader onDone={handleLoaded} />}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Fixed 3D stage: clones no scroll, single WebGL context */}
      <div
        ref={canvasWrapRef}
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ opacity: loaded ? 1 : 0 }}
      >
        <HeadphoneScene scrollRef={scrollRef} className="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/65 via-transparent to-[#0A0A0C]/25 md:from-[#0A0A0C]/55 md:via-transparent md:to-transparent" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 h-[72px] flex items-center justify-between border-b border-[rgba(244,243,239,0.08)]">
          <a
            href="#top"
            onClick={(e) => goTo(e, '#top')}
            className="font-mono-tech text-[13px] tracking-[0.32em] text-[#F4F3EF] hover:text-[#B87333] transition-colors"
          >
            NØRDE
          </a>

          <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
            {[
              ['#instrument', 'Instrument'],
              ['#about', 'About'],
              ['#contact', 'Contact'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => goTo(e, href)}
                className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A8A7A3] hover:text-[#F4F3EF] transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setSpecsOpen(true)}
            className="group flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#C5C7C9] hover:text-[#B87333] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#B87333] inline-block" />
            <span>Specifications</span>
          </button>
        </div>
      </header>

      <main ref={mainRef}>
        <div id="instrument-stage">
          <Hero />
          <ScrollStory />
        </div>

        <div id="about" className="bg-[#0A0A0C]">
          <AboutSection />
        </div>

        <div id="contact" className="bg-[#0A0A0C]">
          <ContactSection />
        </div>
      </main>

      <SpecsDrawer open={specsOpen} onClose={closeSpecs} />
    </>
  );
}
