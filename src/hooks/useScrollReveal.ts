import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope.current);
      const animations: gsap.core.Tween[] = [];

      elements.forEach((element, index) => {
        const tween = gsap.from(element, {
          y: 26,
          autoAlpha: 0,
          duration: 0.85,
          delay: (index % 3) * 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
        });
        animations.push(tween);
      });

      ScrollTrigger.refresh();
      void animations;
    },
    { scope, dependencies: [reduced] },
  );
}

export function useScrollProgress(
  onProgress: (progress: number) => void,
  enabled = true,
) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!enabled || reduced) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      onProgress(max > 0 ? window.scrollY / max : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [enabled, reduced, onProgress]);
}
