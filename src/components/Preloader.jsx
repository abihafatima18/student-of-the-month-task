import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Preloader({ onDone }) {
  const rootRef = useRef(null);
  const [count, setCount] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    let frame;
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(eased * 100);
      setCount(value);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        // exit animation
        const el = rootRef.current;
        if (!el) {
          onDone();
          return;
        }
        gsap.to(el, {
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          delay: 0.25,
          onComplete: onDone,
        });
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  useGSAP(() => {
    gsap.fromTo(
      '.preloader-line',
      { scaleX: 0 },
      { scaleX: 1, duration: 1.6, ease: 'power2.out', transformOrigin: 'left center' }
    );
  }, { scope: rootRef });

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: '#0A0A0C' }}
      aria-label="Loading"
      role="status"
    >
      <div className="w-[min(520px,82vw)]">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.28em] uppercase text-[#8A8A87] mb-3">
              NØRDE / Monitor 01
            </p>
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#C5C7C9]">
              System Initialization
            </p>
          </div>
          <div className="font-mono-tech text-[42px] leading-none tracking-[-0.02em] text-[#F4F3EF] tabular-nums">
            {String(count).padStart(3, '0')}
            <span className="text-[#B87333] text-[20px] ml-1">%</span>
          </div>
        </div>
        <div className="h-px w-full bg-[rgba(244,243,239,0.12)] overflow-hidden">
          <div className="preloader-line h-full w-full bg-[#F4F3EF] origin-left" />
        </div>
        <div className="mt-5 flex justify-between font-mono-tech text-[9px] tracking-[0.2em] uppercase text-[#6F6F6D]">
          <span>Acoustic Reference Instrument</span>
          <span>M-01</span>
        </div>
      </div>
    </div>
  );
}
