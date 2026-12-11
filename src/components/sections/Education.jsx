import { GraduationCap, Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Education({ active }) {
  const { t, ui } = useLanguage();
  const edu = t.education;

  const rows = [
    { k: ui.institution, v: edu.university },
    { k: ui.faculty, v: edu.faculty },
    { k: ui.program, v: edu.degree },
    { k: ui.duration, v: edu.period },
  ];

  return (
    <section id="education" className="relative py-16 md:py-24" aria-labelledby="education-title">
      <div className="container-rail">
        <SectionHeader id="education" active={active} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Education */}
          <Reveal className="min-w-0 lg:col-span-8">
            <article className="datasheet-card datasheet-card--interactive corner-marks h-full">
              <div className="datasheet-header">
                <span className="font-mono text-[11px] tracking-spec text-gold">EDU-01</span>
                <span className="flex items-center gap-2 font-mono text-[10px] tracking-spec text-signal">
                  <span className="led" aria-hidden="true" />
                  {ui.online}
                </span>
              </div>
              <div className="p-5 md:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm border border-hair text-muted">
                    <GraduationCap size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold leading-tight md:text-2xl">{edu.university}</h3>
                    <p className="mt-1.5 text-[15px] text-ink/85">{edu.degree}</p>
                  </div>
                </div>

                <dl className="mt-6 border-t border-hair">
                  {rows.map(({ k, v }) => (
                    <div key={k} className="flex flex-col gap-1 border-b border-hair py-3 sm:flex-row sm:items-center sm:gap-0">
                      <dt className="font-mono text-[10px] uppercase tracking-spec text-faint sm:w-40 sm:shrink-0">{k}</dt>
                      <span className="leader hidden sm:block" aria-hidden="true" />
                      <dd className="text-[14px] text-ink sm:text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </Reveal>

          {/* Languages */}
          <Reveal className="min-w-0 lg:col-span-4" delay={0.06}>
            <article className="datasheet-card datasheet-card--interactive corner-marks h-full">
              <div className="datasheet-header">
                <span className="font-mono text-[11px] tracking-spec text-gold">LNG-02</span>
                <Languages size={14} strokeWidth={1.75} className="text-faint" aria-hidden="true" />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-lg font-semibold">{edu.languagesTitle}</h3>
                <table className="mt-5 w-full border-t border-hair text-left">
                  <caption className="sr-only">{edu.languagesTitle}</caption>
                  <thead>
                    <tr className="border-b border-hair">
                      <th scope="col" className="py-2 font-mono text-[10px] font-normal uppercase tracking-spec text-faint">
                        {ui.language}
                      </th>
                      <th scope="col" className="py-2 text-right font-mono text-[10px] font-normal uppercase tracking-spec text-faint">
                        {ui.level}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {edu.languages.map((l) => (
                      <tr key={l.name} className="border-b border-hair last:border-b-0">
                        <td className="py-3 text-[14px] text-ink">{l.name}</td>
                        <td className="py-3 text-right font-mono text-[12px] text-muted">{l.level}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
