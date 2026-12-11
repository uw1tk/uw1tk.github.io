import { useLanguage } from '../../context/LanguageContext.jsx';
import Reveal from './Reveal.jsx';

/** Datasheet-style section header: `01 // EXPERIENCE` + title + hairline rule. */
export default function SectionHeader({ id, active, meta }) {
  const { t, lang } = useLanguage();
  const section = t.sections[id];
  const locale = lang === 'tr' ? 'tr-TR' : 'en-US';

  return (
    <Reveal className="mb-8 md:mb-10">
      <div className="flex items-center gap-3">
        <span className="section-indicator" data-active={active ? 'true' : 'false'} aria-hidden="true" />
        <span className={`mono-label transition-colors duration-300 ${active ? 'text-gold' : ''}`}>
          {section.code} // {t.nav[id] ? t.nav[id].toLocaleUpperCase(locale) : section.title.toLocaleUpperCase(locale)}
        </span>
        <span className="section-rule flex-1" aria-hidden="true" />
        {meta && <span className="mono-label hidden text-faint sm:inline">{meta}</span>}
      </div>
      <h2 id={`${id}-title`} className="section-title mt-4 font-semibold balance">
        {section.title}
      </h2>
    </Reveal>
  );
}
