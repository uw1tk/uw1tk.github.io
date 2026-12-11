import { Building2, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Experience({ active }) {
  const { t, ui } = useLanguage();

  return (
    <section id="experience" className="relative py-16 md:py-24" aria-labelledby="experience-title">
      <div className="container-rail">
        <SectionHeader id="experience" active={active} meta={`${t.experience.length} // ENTRY`} />

        <ol className="relative space-y-6">
          {t.experience.map((exp, idx) => (
            <Reveal as="li" key={exp.id} delay={idx * 0.06}>
              <article className="datasheet-card datasheet-card--interactive corner-marks">
                {/* Header strip */}
                <div className="datasheet-header flex-wrap">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] font-medium tracking-spec text-gold">{exp.id}</span>
                    <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                    <span className="mono-label text-[10px]">{ui.departmentValue}</span>
                  </div>
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-spec text-signal">
                    <span className="led" aria-hidden="true" />
                    {exp.period}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
                  {/* Identity / metadata column */}
                  <div className="min-w-0 border-b border-hair p-5 md:p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
                    <h3 className="text-xl font-semibold leading-tight md:text-2xl">{exp.company}</h3>
                    <p className="mt-2 text-[15px] text-ink/85">{exp.role}</p>

                    <dl className="mt-6 space-y-0 border-t border-hair">
                      {[
                        { icon: Building2, k: ui.department, v: ui.departmentValue },
                        { icon: Calendar, k: ui.period, v: exp.period },
                        { icon: MapPin, k: ui.location, v: exp.location },
                      ].map(({ icon: Icon, k, v }) => (
                        <div key={k} className="flex items-center gap-3 border-b border-hair py-2.5">
                          <Icon size={13} strokeWidth={1.75} className="shrink-0 text-faint" aria-hidden="true" />
                          <dt className="font-mono text-[10px] uppercase tracking-spec text-faint">{k}</dt>
                          <span className="leader" aria-hidden="true" />
                          <dd className="text-right text-[13px] text-ink">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Responsibilities */}
                  <div className="min-w-0 p-5 md:p-6 lg:col-span-8">
                    <p className="mono-label mb-4 text-[10px] text-faint">{ui.responsibilities}</p>
                    <ul className="space-y-4">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="flex gap-4">
                          <span className="mt-[3px] shrink-0 font-mono text-[11px] text-gold/80 tabular">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <p className="text-[15px] leading-relaxed text-muted pretty">{h}</p>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-hair pt-5">
                      <span className="mono-label mr-1 text-[10px] text-faint">{ui.keywords}</span>
                      {exp.tags.map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
