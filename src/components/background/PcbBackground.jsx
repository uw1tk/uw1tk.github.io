import { memo, useEffect, useRef } from 'react';

/**
 * One 480×480 PCB tile: 45°-routed traces, SMD/THT pads, vias, an IC footprint
 * and silkscreen designators. Rendered twice (base + x-ray copper) with different palettes.
 */
function PcbTile({ palette }) {
  const { trace, pad, silk, hole } = palette;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Main horizontal differential pair (seamless at x=0/480) */}
      <g stroke={trace} strokeWidth="1.25">
        <path d="M0 60 H140 L180 100 H300 L340 60 H480" />
        <path d="M0 72 H135 L175 112 H305 L345 72 H480" />
        {/* Vertical buses (seamless at y=0/480) */}
        <path d="M120 0 V180 L160 220 V340 L120 380 V480" />
        <path d="M400 0 V140 L360 180 V260 L400 300 V480" />
        {/* IC fan-out */}
        <path d="M270 284 H306 L336 254 V214" />
        <path d="M270 312 H318 L348 342 V398" />
        <path d="M270 340 H296 L316 360 V430 L300 446" />
        <path d="M186 284 H176" />
        <path d="M186 340 H176" />
        {/* Resistor link to vertical bus */}
        <path d="M70 205 H92 L120 177" />
        {/* Lower-left route */}
        <path d="M0 410 H58 L98 450 H196 L232 414 H252" />
        {/* Capacitor link */}
        <path d="M400 362 H424" />
        {/* Header J1 routes */}
        <path d="M30 262 V300 L50 320 H84" />
        <path d="M72 262 V244 L92 224 H112" strokeWidth="1" />
        {/* Short service stubs */}
        <path d="M250 40 V20 L270 0" strokeWidth="1" />
        <path d="M440 220 H470 L480 210" strokeWidth="1" />
        <path d="M0 210 L10 220 H20" strokeWidth="1" />
      </g>

      {/* Wide power trace */}
      <path d="M0 160 H40 L70 130 H96" stroke={trace} strokeWidth="3" />
      <path d="M480 160 H464" stroke={trace} strokeWidth="3" />

      {/* IC footprint U3 (SOIC-10 style) */}
      <rect x="196" y="270" width="64" height="84" rx="2" stroke={silk} strokeWidth="1" />
      <circle cx="205" cy="279" r="2" fill={silk} stroke="none" />
      <g fill={pad} stroke="none">
        {[284, 298, 312, 326, 340].map((y) => (
          <g key={y}>
            <rect x="184" y={y - 3} width="12" height="6" rx="0.5" />
            <rect x="260" y={y - 3} width="12" height="6" rx="0.5" />
          </g>
        ))}
      </g>

      {/* Resistor R12 (0805) */}
      <rect x="40" y="198" width="9" height="14" rx="0.5" fill={pad} stroke="none" />
      <rect x="61" y="198" width="9" height="14" rx="0.5" fill={pad} stroke="none" />
      <rect x="35" y="193" width="40" height="24" rx="1" stroke={silk} strokeWidth="0.8" />

      {/* Capacitor C4 */}
      <rect x="424" y="355" width="8" height="14" rx="0.5" fill={pad} stroke="none" />
      <rect x="442" y="355" width="8" height="14" rx="0.5" fill={pad} stroke="none" />
      <path d="M420 350 H454 M420 374 H454" stroke={silk} strokeWidth="0.8" />

      {/* THT header J1 */}
      <rect x="20" y="252" width="66" height="20" rx="1" stroke={silk} strokeWidth="0.8" />
      {[30, 44, 58, 72].map((x, i) => (
        <g key={x}>
          {i === 0 ? (
            <rect x={x - 5} y="257" width="10" height="10" fill={pad} stroke="none" />
          ) : (
            <circle cx={x} cy="262" r="5" fill={pad} stroke="none" />
          )}
          <circle cx={x} cy="262" r="2" fill={hole} stroke="none" />
        </g>
      ))}

      {/* Terminal pads */}
      <g stroke="none">
        {[
          [336, 214],
          [348, 398],
          [252, 414],
          [84, 320],
          [112, 224],
          [176, 284],
          [176, 340],
          [96, 130],
          [300, 446],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="4.5" fill={pad} />
            <circle cx={x} cy={y} r="1.7" fill={hole} />
          </g>
        ))}
      </g>

      {/* Vias */}
      <g stroke="none">
        {[
          [40, 140],
          [250, 40],
          [440, 220],
          [300, 112],
          [180, 100],
          [20, 470],
          [460, 470],
          [160, 220],
          [360, 180],
        ].map(([x, y]) => (
          <g key={`v-${x}-${y}`}>
            <circle cx={x} cy={y} r="3.2" fill={pad} />
            <circle cx={x} cy={y} r="1.3" fill={hole} />
          </g>
        ))}
      </g>

      {/* Fiducial */}
      <circle cx="450" cy="30" r="3" fill={pad} stroke="none" />
      <circle cx="450" cy="30" r="7" stroke={silk} strokeWidth="0.8" />

      {/* Silkscreen designators */}
      <g
        fill={silk}
        stroke="none"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="8"
        letterSpacing="0.08em"
      >
        <text x="198" y="264">U3</text>
        <text x="36" y="188">R12</text>
        <text x="425" y="344">C4</text>
        <text x="20" y="247">J1</text>
        <text x="328" y="206">TP1</text>
        <text x="430" y="52">FID</text>
        <text x="206" y="372">EEE-REV.A</text>
      </g>
    </g>
  );
}

const BASE = { trace: '#24242B', pad: '#2B2B33', silk: '#2F2F37', hole: '#09090B' };
const XRAY = { trace: '#B48A3C', pad: '#D4AF37', silk: '#8A7A5A', hole: '#09090B' };

function PcbPattern({ id, palette }) {
  return (
    <svg className="pcb-layer" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="480" height="480" patternUnits="userSpaceOnUse">
          <PcbTile palette={palette} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function PcbBackground() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduce.matches) return undefined;

    const target = { x: -1000, y: -1000 };
    const current = { x: -1000, y: -1000 };
    let frame = 0;
    let running = false;
    let primed = false;

    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      root.style.setProperty('--mouse-x', `${current.x.toFixed(1)}px`);
      root.style.setProperty('--mouse-y', `${current.y.toFixed(1)}px`);
      if (Math.abs(target.x - current.x) > 0.3 || Math.abs(target.y - current.y) > 0.3) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!primed) {
        // Jump to the first position instead of sweeping in from off-screen.
        current.x = target.x;
        current.y = target.y;
        primed = true;
      }
      root.dataset.xray = 'on';
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      root.dataset.xray = 'off';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="pcb-bg" data-xray="off" aria-hidden="true">
      <div className="pcb-layer pcb-layer--base">
        <PcbPattern id="pcb-base" palette={BASE} />
      </div>
      <div className="pcb-layer pcb-layer--xray">
        <PcbPattern id="pcb-xray" palette={XRAY} />
      </div>
      <div className="pcb-lens" />
    </div>
  );
}

export default memo(PcbBackground);
