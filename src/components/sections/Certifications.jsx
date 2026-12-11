import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import SmartLink from '../ui/SmartLink.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Certifications({ active }) {
  const { t, ui, meta } = useLanguage();

  return (
    <section id="certificates" className="relative py-16 md:py-20" aria-labelledby="certificates-title">
      <div className="container-rail">
        <SectionHeader id="certificates" active={active} />

        <div className="space-y-4">
          {t.certificates.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.05}>
              <article className="datasheet-card datasheet-card--interactive corner-marks">
                <div className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:gap-6 md:p-6">
                  {/* Seal */}
                  <div
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-sm border border-gold/35 bg-gold/[0.05] text-gold"
                    aria-hidden="true"
                  >
                    <Award size={24} strokeWidth={1.5} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="font-mono text-[11px] tracking-spec text-gold">CRT-0{i + 1}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-spec text-signal">
                        <ShieldCheck size={12} strokeWidth={2} aria-hidden="true" />
                        {ui.verified}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold leading-snug md:text-xl">{cert.title}</h3>
                    <p className="mt-1.5 font-mono text-[12px] leading-relaxed text-muted break-tech">{cert.issuer}</p>
                  </div>

                  <div className="shrink-0">
                    <SmartLink href={meta.teknofestCertUrl} icon={ExternalLink} ariaLabel={cert.cta}>
                      {cert.cta}
                    </SmartLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
