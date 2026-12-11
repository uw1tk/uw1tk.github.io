import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { scrollToId } from '../../utils/helpers';

/**
 * Scroll-driven main signal bus. The copper trace energizes along the left rail as the
 * page scrolls; each section owns a via that lights up when reached.
 */
export default function SignalBus({ ids, positions, active }) {
  const { t, ui, lang } = useLanguage();
  const railRef = useRef(null);
  const [height, setHeight] = useState(0);
  const heightMV = useMotionValue(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4, restDelta: 0.0005 });
  const fill = reduce ? scrollYProgress : spring;
  const headY = useTransform([fill, heightMV], ([v, h]) => Math.max(0, Math.min(1, v)) * h);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const h = entry.contentRect.height;
      setHeight(h);
      heightMV.set(h);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [heightMV]);

  const activeIndex = ids.indexOf(active);

  return (
    <nav ref={railRef} className="signal-bus" aria-label={ui.signalBus}>
      {height > 0 && (
        <svg
          className="signal-bus__svg"
          viewBox={`0 0 5 ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="bus-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={height}>
              <stop offset="0%" stopColor="#8A7334" />
              <stop offset="35%" stopColor="#C5A059" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
            <radialGradient id="bus-head-glow">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Unpowered trace */}
          <line x1="2.5" y1="0" x2="2.5" y2={height} stroke="#26262C" strokeWidth="1" />
          {/* Energized trace */}
          <motion.path
            d={`M 2.5 0 L 2.5 ${height}`}
            fill="none"
            stroke="url(#bus-gold)"
            strokeWidth="1.75"
            strokeLinecap="square"
            style={{ pathLength: fill }}
          />
          {/* Signal head */}
          <motion.circle className="bus-head" cx="2.5" r="6" fill="url(#bus-head-glow)" style={{ cy: headY }} />
          <motion.circle cx="2.5" r="1.6" fill="#F4E3A6" style={{ cy: headY }} />
        </svg>
      )}

      <span className="signal-bus__terminal" style={{ top: 0 }} aria-hidden="true" />
      <span className="signal-bus__terminal" style={{ top: '100%' }} aria-hidden="true" />

      {ids.map((id, i) => {
        const section = t.sections[id];
        const state = i === activeIndex ? 'active' : i < activeIndex ? 'passed' : 'idle';
        return (
          <button
            key={id}
            type="button"
            className="via"
            data-state={state}
            style={{ top: `${positions[i] * 100}%` }}
            onClick={() => scrollToId(id)}
            aria-label={`${ui.goToSection}: ${section.code} — ${section.title}`}
            aria-current={state === 'active' ? 'true' : undefined}
          >
            <span className="via__ring" />
            <span className="via__stub" aria-hidden="true" />
            <span className="via__label" aria-hidden="true">
              <span className="via__code">{section.code}</span>
              <span className="via__title">
                {' // '}
                {section.title.toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
