import { useCallback, useState } from 'react';
import { ArrowUpRight, Award, ExternalLink, Github, ScanSearch } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { isPlaceholder } from '../../utils/helpers';
import SectionHeader from '../ui/SectionHeader.jsx';
import SmartLink from '../ui/SmartLink.jsx';
import Reveal from '../ui/Reveal.jsx';
import ProjectModal from './ProjectModal.jsx';

function ProjectCard({ project, onInspect }) {
  const { t, ui, meta } = useLanguage();
  const featured = project.featured;
  const certHref = !isPlaceholder(project.certificateUrl)
    ? project.certificateUrl
    : !isPlaceholder(meta.teknofestCertUrl) && featured
      ? meta.teknofestCertUrl
      : project.certificateUrl ?? (featured ? meta.teknofestCertUrl : null);

  const stop = (e) => e.stopPropagation();

  return (
    <article
      className="datasheet-card datasheet-card--interactive corner-marks group flex h-full cursor-pointer flex-col"
      onClick={() => onInspect(project)}
    >
      {/* Header strip */}
      <div className="datasheet-header">
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 font-mono text-[11px] font-medium tracking-spec text-gold">{project.id}</span>
          <span className="h-3 w-px shrink-0 bg-white/15" aria-hidden="true" />
          <span className="truncate font-mono text-[10px] uppercase tracking-spec text-muted">{project.category}</span>
        </div>
        <ArrowUpRight
          size={15}
          strokeWidth={1.75}
          className="shrink-0 text-faint transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
          aria-hidden="true"
        />
      </div>

      <div className={`flex flex-1 flex-col p-5 md:p-6 ${featured ? 'lg:grid lg:grid-cols-12 lg:gap-8' : ''}`}>
        <div className={featured ? 'min-w-0 lg:col-span-7' : 'min-w-0'}>
          {featured && (
            <span className="mb-4 inline-flex items-center gap-2 rounded-sm border border-gold/30 bg-gold/[0.06] px-2 py-1 font-mono text-[10px] tracking-spec text-gold">
              <Award size={12} strokeWidth={2} aria-hidden="true" />
              FLAGSHIP // TEKNOFEST 2025
            </span>
          )}
          <h3
            className={`font-semibold leading-tight break-tech balance ${
              featured ? 'text-2xl md:text-[28px]' : 'text-lg md:text-xl'
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-2 font-mono text-[11px] tracking-wide text-faint">
            {project.role} <span className="text-white/20">/</span> {project.period}
          </p>
          <p className={`mt-4 leading-relaxed text-muted pretty ${featured ? 'text-[15px] md:text-base' : 'text-[14px]'}`}>
            {project.shortDesc}
          </p>
        </div>

        <div className={`mt-6 flex min-w-0 flex-1 flex-col justify-end ${featured ? 'lg:col-span-5 lg:mt-0' : ''}`}>
          {featured && (
            <ul className="mb-5 hidden border-t border-hair lg:block">
              {project.details.slice(0, 3).map((d, i) => (
                <li key={i} className="flex gap-3 border-b border-hair py-2.5 text-[13px] leading-snug text-muted">
                  <span className="font-mono text-[10px] text-gold/80 tabular">{String(i + 1).padStart(2, '0')}</span>
                  <span className="line-clamp-2">{d}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-hair pt-5" onClick={stop}>
            <button type="button" className="btn-ghost btn-sm" onClick={() => onInspect(project)}>
              <ScanSearch size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.ui.inspectSpecs}</span>
            </button>
            {project.repoUrl !== null && (
              <SmartLink href={project.repoUrl} icon={Github} size="sm" ariaLabel={`${t.ui.viewRepo} — ${project.id}`}>
                {t.ui.viewRepo}
              </SmartLink>
            )}
            {project.demoUrl && (
              <SmartLink href={project.demoUrl} icon={ExternalLink} size="sm" ariaLabel={`${ui.demo} — ${project.id}`}>
                {ui.demo}
              </SmartLink>
            )}
            {certHref !== null && (
              <SmartLink href={certHref} icon={Award} size="sm" ariaLabel={ui.certificate}>
                {ui.certificate}
              </SmartLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ active }) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(null);
  const selected = t.projects.find((p) => p.id === selectedId) || null;
  const closeModal = useCallback(() => setSelectedId(null), []);

  return (
    <section id="projects" className="relative py-16 md:py-24" aria-labelledby="projects-title">
      <div className="container-rail">
        <SectionHeader id="projects" active={active} meta={`${t.projects.length} // MODULES`} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.06} className={`min-w-0 ${p.featured ? 'md:col-span-2' : ''}`}>
              <ProjectCard project={p} onInspect={(proj) => setSelectedId(proj.id)} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}
