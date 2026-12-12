import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Github, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { isPlaceholder } from '../../utils/helpers';
import SmartLink from '../ui/SmartLink.jsx';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function ModalBody({ project, onClose }) {
  const { t, ui, meta } = useLanguage();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // Focus management, Esc to close, focus trap, scroll lock.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbarGap > 0) document.body.style.paddingRight = `${scrollbarGap}px`;

    const raf = requestAnimationFrame(() => closeRef.current && closeRef.current.focus());

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const nodes = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE));
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    };
  }, [onClose]);

  const metaRows = [
    { k: ui.role, v: project.role },
    { k: ui.period, v: project.period },
    { k: ui.category, v: project.category },
  ];

  const certHref = !isPlaceholder(project.certificateUrl)
    ? project.certificateUrl
    : !isPlaceholder(meta.teknofestCertUrl) && project.featured
      ? meta.teknofestCertUrl
      : project.certificateUrl ?? (project.featured ? meta.teknofestCertUrl : null);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-desc"
        className="datasheet-card corner-marks relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-b-none border-hair2 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)] sm:max-h-[86vh] sm:rounded-md"
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {/* Header */}
        <div className="datasheet-header shrink-0 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-mono text-[11px] font-medium tracking-spec text-gold">{project.id}</span>
            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
            <span className="truncate font-mono text-[10px] tracking-spec text-muted">TECHNICAL SPEC // DATASHEET</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-8 shrink-0 items-center gap-2 rounded-sm border border-hair px-2.5 font-mono text-[10px] tracking-spec text-muted transition-colors hover:border-gold/60 hover:text-ink"
            aria-label={t.ui.closeModal}
          >
            <span className="hidden sm:inline">ESC</span>
            <X size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="p-5 md:p-8">
            <h3 id="modal-title" className="text-2xl font-semibold leading-tight break-tech balance md:text-3xl">
              {project.title}
            </h3>

            <dl className="mt-6 grid grid-cols-1 border-t border-hair sm:grid-cols-3 sm:border-l">
              {metaRows.map(({ k, v }) => (
                <div key={k} className="min-w-0 border-b border-hair py-3 sm:border-r sm:px-4">
                  <dt className="font-mono text-[10px] uppercase tracking-spec text-faint">{k}</dt>
                  <dd className="mt-1.5 text-[13px] leading-snug text-ink break-tech">{v}</dd>
                </div>
              ))}
            </dl>

            <section className="mt-8">
              <h4 className="mono-label mb-3 text-[10px] text-gold">§1 // {ui.scope}</h4>
              <p id="modal-desc" className="text-[15px] leading-relaxed text-muted pretty">
                {project.shortDesc}
              </p>
            </section>

            <section className="mt-8">
              <h4 className="mono-label mb-3 text-[10px] text-gold">§2 // {t.ui.technicalHighlights}</h4>
              <ol className="border-t border-hair">
                {project.details.map((d, i) => (
                  <li key={i} className="flex gap-4 border-b border-hair py-4">
                    <span className="mt-0.5 shrink-0 font-mono text-[11px] text-gold/80 tabular">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[14px] leading-relaxed text-ink/85 pretty md:text-[15px]">{d}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-8">
              <h4 className="mono-label mb-3 text-[10px] text-gold">§3 // {ui.stack}</h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-hair bg-white/[0.012] px-5 py-3.5 md:px-8">
          <span className="font-mono text-[10px] tracking-spec text-faint">{ui.rev}</span>
          <div className="flex flex-wrap gap-2">
            {project.repoUrl !== null && (
              <SmartLink href={project.repoUrl} icon={Github} size="sm" ariaLabel={t.ui.viewRepo}>
                {t.ui.viewRepo}
              </SmartLink>
            )}
            {project.demoUrl && (
              <SmartLink href={project.demoUrl} icon={ExternalLink} size="sm" ariaLabel={ui.demo}>
                {ui.demo}
              </SmartLink>
            )}
            {certHref !== null && (
              <SmartLink href={certHref} icon={Award} size="sm" ariaLabel={ui.certificate}>
                {ui.certificate}
              </SmartLink>
            )}
            <button type="button" onClick={onClose} className="btn-ghost btn-sm">
              {t.ui.closeModal}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectModal({ project, onClose }) {
  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>{project && <ModalBody key={project.id} project={project} onClose={onClose} />}</AnimatePresence>,
    document.body
  );
}
