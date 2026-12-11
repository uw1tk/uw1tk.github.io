import { useEffect, useRef, useState } from 'react';

/**
 * Maps each section to a normalized position (0..1) along the page scroll range,
 * and reports which section is currently active.
 *
 * position = (sectionTop - viewport * anchor) / (docHeight - viewport)
 *
 * This matches framer-motion's `scrollYProgress`, so the energized bus fill reaches
 * a section's via exactly when that section crosses the activation line.
 */
export function useSectionProgress(ids, anchor = 0.35) {
  const [positions, setPositions] = useState(() => ids.map((_, i) => (i + 1) / (ids.length + 1)));
  const [active, setActive] = useState(null);
  const positionsRef = useRef(positions);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      const vh = window.innerHeight;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - vh);
      const next = ids.map((id) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const p = (top - vh * anchor) / scrollable;
        return Math.min(1, Math.max(0, p));
      });
      positionsRef.current = next;
      setPositions((prev) =>
        prev.length === next.length && prev.every((v, i) => Math.abs(v - next[i]) < 0.0005) ? prev : next
      );
      update();
    };

    const update = () => {
      const vh = window.innerHeight;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = window.scrollY / scrollable;
      const pos = positionsRef.current;
      let current = null;
      for (let i = 0; i < pos.length; i += 1) {
        if (progress + 0.0015 >= pos[i]) current = ids[i];
      }
      // At the very bottom, force the last section active (short final sections).
      if (window.scrollY >= scrollable - 2) current = ids[ids.length - 1];
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    // Fonts can shift layout after load.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure).catch(() => {});

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, [ids, anchor]);

  return { positions, active };
}
