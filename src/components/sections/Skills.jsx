import { Cpu, Factory, Terminal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';

const GROUP_META = [
  { icon: Cpu, code: 'A', ref: 'HW' },
  { icon: Terminal, code: 'B', ref: 'SW' },
  { icon: Factory, code: 'C', ref: 'IND' },
];

export default function Skills({ active }) {
  const { t, ui } = useLanguage();

  return (
    <section id="skills" className="relative py-16 md:py-24" aria-labelledby="skills-title">
      <div className="container-rail">
        <SectionHeader id="skills" active={active} meta="TBL-04 // A–C" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.skills.map((group, gi) => {
            const { icon: Icon, code, ref } = GROUP_META[gi] || GROUP_META[0];
            return (
              <Reveal key={group.group} delay={gi * 0.06} className={`min-w-0 ${gi === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                <div className="datasheet-card datasheet-card--interactive corner-marks h-full">
                  {/* Table caption */}
                  <div className="datasheet-header">
                    <span className="font-mono text-[11px] tracking-spec text-gold">
                      TBL-04.{code}
                    </span>
                    <span className="font-mono text-[10px] tracking-spec text-faint">{ref}</span>
                  </div>

                  <div className="flex items-center gap-3 px-5 pb-4 pt-5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm border border-hair text-muted">
                      <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="text-[16px] font-semibold leading-tight">{group.group}</h3>
                  </div>

                  <table className="w-full border-t border-hair text-left">
                    <caption className="sr-only">{group.group}</caption>
                    <thead>
                      <tr className="border-b border-hair">
                        <th scope="col" className="w-16 py-2 pl-5 font-mono text-[10px] font-normal tracking-spec text-faint">
                          REF
                        </th>
                        <th scope="col" className="py-2 pr-5 font-mono text-[10px] font-normal uppercase tracking-spec text-faint">
                          {ui.parameter}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.items.map((item, i) => (
                        <tr key={item} className="spec-row border-b border-hair last:border-b-0">
                          <td className="py-3 pl-5 align-top font-mono text-[11px] text-faint tabular">
                            {code}-{String(i + 1).padStart(2, '0')}
                          </td>
                          <td className="py-3 pr-5 text-[14px] leading-snug text-ink/90 break-tech">{item}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
