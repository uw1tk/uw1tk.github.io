import { ArrowUp, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { copyText, isPlaceholder } from '../../utils/helpers';

function FooterLink({ href, icon: Icon, label }) {
  const { ui } = useLanguage();
  const base = 'inline-flex items-center gap-2 py-1 text-[13px] transition-colors';
  if (isPlaceholder(href)) {
    return (
      <span role="link" aria-disabled="true" title={ui.linkPending} className={`${base} cursor-not-allowed text-faint`}>
        <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
        {label}
      </span>
    );
  }
  const ext = /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={`${base} text-muted hover:text-gold`} {...ext}>
      <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
      {label}
    </a>
  );
}

export default function Footer({ notify }) {
  const { meta, ui, t } = useLanguage();
  const year = new Date().getFullYear();

  const onCopy = async () => {
    const ok = await copyText(meta.email);
    notify(ok ? ui.emailCopied : ui.copyFailed, ok ? 'success' : 'error');
  };

  return (
    <footer className="relative mt-8 border-t border-hair bg-mask/80 backdrop-blur-[2px]">
      <div className="container-rail py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-spec text-faint">EOF // {ui.contact}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{meta.name}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${meta.email}`}
                className="font-mono text-[13px] text-muted transition-colors hover:text-gold break-tech"
              >
                {meta.email}
              </a>
              <button
                type="button"
                onClick={onCopy}
                className="grid h-7 w-7 place-items-center rounded-sm border border-hair text-faint transition-colors hover:border-gold/60 hover:text-ink"
                aria-label={t.hero.copyEmail}
                title={t.hero.copyEmail}
              >
                <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <FooterLink href={`mailto:${meta.email}`} icon={Mail} label={ui.email} />
            <FooterLink href={meta.githubUrl} icon={Github} label="GitHub" />
            <FooterLink href={meta.linkedinUrl} icon={Linkedin} label="LinkedIn" />
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-hair px-3 py-1.5 font-mono text-[11px] tracking-spec text-muted transition-colors hover:border-gold/60 hover:text-ink"
            >
              <ArrowUp size={12} strokeWidth={2} aria-hidden="true" />
              <span className="uppercase">{ui.backToTop}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-hair pt-6 font-mono text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {meta.name}. {ui.rights}
          </span>
          <span className="tracking-wide">
            {meta.location} <span className="text-white/20">//</span> {ui.rev}
          </span>
        </div>
      </div>
    </footer>
  );
}
