import { useEffect, useRef } from 'react';

/**
 * Hairline signal bar that tracks page scroll progress. Uses one rAF loop
 * scheduled from passive scroll events so it never blocks scrolling.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.setProperty('--scroll-progress', progress.toFixed(4));
      el.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame
        ? window.requestAnimationFrame(update)
        : window.setTimeout(update, 16);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) {
        if (window.cancelAnimationFrame) window.cancelAnimationFrame(frame);
        else window.clearTimeout(frame);
      }
    };
  }, []);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
