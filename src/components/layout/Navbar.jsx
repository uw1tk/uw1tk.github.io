import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { scrollToId } from '../../utils/helpers';

const NAV_ITEMS = ['experience', 'projects', 'skills', 'education'];

function LangToggle() {
  const { lang, setLang, ui } = useLanguage();
  return (
    <div
      role="group"
      aria-label={ui.switchLang}
      className="flex h-9 items-center rounded-sm border border-hair bg-surface/70 p-0.5 font-mono text-[11px] tracking-spec"
    >
      {['tr', 'en'].map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            lang={code}
            className={`h-full rounded-[2px] px-2 uppercase sm:px-2.5 transition-colors duration-200 ${
              isActive ? 'bg-white/[0.08] text-ink' : 'text-faint hover:text-muted'
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar({ active }) {
  const { t, ui, meta } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <header className="nav-shell fixed inset-x-0 top-0 z-50" data-scrolled={scrolled || open ? 'true' : 'false'}>
      <div className="container-rail flex h-16 items-center justify-between gap-2 sm:gap-3">
        {/* Monogram */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label={meta.name}
        >
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-sm border border-hair2 font-mono text-[11px] font-semibold text-ink transition-colors group-hover:border-gold"
            aria-hidden="true"
          >
            ÜK
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-[12px] font-semibold tracking-[0.06em] text-ink sm:text-[13px] sm:tracking-[0.08em]">ÜMİT KARAKUŞ</span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-spec text-faint sm:block">EEE // ANKARA</span>
          </span>
        </a>

        {/* Center links */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={`nav-link block px-3 py-2 text-[13px] transition-colors duration-200 ${
                    active === id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right controls */}
        <div className="flex shrink-0 items-center gap-2">
          <LangToggle />
          <a
            href={meta.cvPath}
            download
            className="btn-primary btn-sm h-9 min-h-0 px-3 font-mono text-[11px] tracking-spec"
            aria-label={t.nav.downloadCv}
          >
            <FileDown size={14} strokeWidth={2} aria-hidden="true" className="hidden sm:block" />
            <span>CV<span className="hidden lg:inline"> (PDF)</span></span>
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-sm border border-hair text-muted transition-colors hover:text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.closeMenu : ui.menu}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-hair md:hidden"
          >
            <ul className="container-rail py-2">
              {NAV_ITEMS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    className={`flex items-center justify-between border-b border-hair py-3.5 text-sm last:border-0 ${
                      active === id ? 'text-ink' : 'text-muted'
                    }`}
                  >
                    <span>{t.nav[id]}</span>
                    <span className={`font-mono text-[11px] ${active === id ? 'text-gold' : 'text-faint'}`}>
                      {t.sections[id].code}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
