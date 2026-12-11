import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';

/** Technical "spec card" — an IC-style pinout summarising the core engineering focus. */
export default function SpecCard() {
  const { t, ui } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const specs = t.hero.specs;
  const current = specs[activeIdx] || specs[0];

  return (
    <div className="datasheet-card datasheet-card--interactive corner-marks scan-host w-full">
      {/* Header */}
      <div className="datasheet-header">
        <span className="mono-label truncate text-ink/90">{t.hero.specCardTitle}</span>
        <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-spec text-signal">
          <span className="led" aria-hidden="true" />
          {ui.online}
        </span>
      </div>

      {/* Waveform strip */}
      <div className="schematic-grid relative border-b border-hair px-4 py-3" aria-hidden="true">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-spec text-faint">
          <span>CH1 // CLK</span>
          <span className="tabular">1.000 kHz</span>
        </div>
        <svg viewBox="0 0 320 36" className="h-9 w-full" preserveAspectRatio="none">
          <path
            d="M0 28 H20 V8 H60 V28 H100 V8 H140 V28 H180 V8 H220 V28 H260 V8 H300 V28 H320"
            fill="none"
            stroke="#2E2E35"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="trace-flow"
            d="M0 28 H20 V8 H60 V28 H100 V8 H140 V28 H180 V8 H220 V28 H260 V8 H300 V28 H320"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1.5"
            strokeDasharray="34 206"
          />
        </svg>
      </div>

      {/* Pinout */}
      <div className="relative py-2">
        {/* IC body edge */}
        <span className="absolute bottom-3 left-[54px] top-3 w-px bg-white/10" aria-hidden="true" />
        <ul>
          {specs.map((spec, i) => {
            const isActive = i === activeIdx;
            return (
              <li key={spec.label}>
                <button
                  type="button"
                  className="spec-row flex w-full items-center gap-0 py-2.5 pl-4 pr-4 text-left"
                  data-active={isActive ? 'true' : 'false'}
                  onMouseEnter={() => setActiveIdx(i)}
                  onFocus={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                  aria-pressed={isActive}
                >
                  <svg width="40" height="12" viewBox="0 0 40 12" className="shrink-0" aria-hidden="true">
                    <circle
                      className="pin-pad"
                      data-active={isActive ? 'true' : 'false'}
                      cx="5"
                      cy="6"
                      r="3.5"
                      fill="#09090B"
                      stroke="#3F3F46"
                      strokeWidth="1.25"
                    />
                    <line
                      className="pin-line"
                      data-active={isActive ? 'true' : 'false'}
                      x1="9"
                      y1="6"
                      x2="40"
                      y2="6"
                      stroke="#3F3F46"
                      strokeWidth="1.25"
                    />
                  </svg>
                  <span
                    className={`ml-3 w-7 shrink-0 font-mono text-[10px] tracking-wider transition-colors ${
                      isActive ? 'text-gold' : 'text-faint'
                    }`}
                  >
                    P{i + 1}
                  </span>
                  <span className="w-[76px] shrink-0 font-mono text-[10px] tracking-spec text-muted sm:w-[84px]">
                    {spec.label}
                  </span>
                  <span
                    className={`min-w-0 flex-1 text-right text-[13px] leading-snug transition-colors break-tech ${
                      isActive ? 'text-ink' : 'text-ink/80'
                    }`}
                  >
                    {spec.value}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Readout */}
      <div className="grid grid-cols-3 border-t border-hair font-mono text-[10px] tracking-spec">
        <div className="border-r border-hair px-4 py-3">
          <div className="text-faint">PIN</div>
          <div className="mt-1 text-gold tabular">P{activeIdx + 1}</div>
        </div>
        <div className="min-w-0 border-r border-hair px-4 py-3">
          <div className="text-faint">NET</div>
          <div className="mt-1 truncate text-ink">{current.label}</div>
        </div>
        <div className="px-4 py-3">
          <div className="text-faint">REV</div>
          <div className="mt-1 text-ink">A</div>
        </div>
      </div>
    </div>
  );
}
