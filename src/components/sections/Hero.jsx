import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { copyText } from '../../utils/helpers';
import SmartLink from '../ui/SmartLink.jsx';
import SpecCard from './SpecCard.jsx';

const ease = [0.2, 0.7, 0.2, 1];

export default function Hero({ notify }) {
  const { t, ui, meta } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const ok = await copyText(meta.email);
    if (ok) {
      setCopied(true);
      notify(ui.emailCopied);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } else {
      notify(ui.copyFailed, 'error');
    }
  };

  const item = (i) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 * i, ease },
  });

  return (
    <section id="top" className="relative pb-20 pt-28 md:pb-28 md:pt-36" aria-labelledby="hero-title">
      <div className="container-rail">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div {...item(0)}>
              <span className="inline-flex max-w-full items-center gap-2.5 rounded-sm border border-hair bg-surface/70 px-3 py-2">
                <span className="led shrink-0" aria-hidden="true" />
                <span className="font-mono text-[10px] leading-tight tracking-spec text-muted sm:text-[11px]">
                  {t.hero.status}
                </span>
              </span>
            </motion.div>

            <motion.h1 id="hero-title" className="display-name mt-7 text-ink" {...item(1)}>
              {t.hero.title}
              <span className="text-gold">.</span>
            </motion.h1>

            <motion.p
              className="mt-5 max-w-2xl text-lg font-medium leading-snug text-ink/90 balance md:text-xl"
              {...item(2)}
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted pretty md:text-base" {...item(3)}>
              {t.hero.summary}
            </motion.p>

            {/* Actions */}
            <motion.div className="mt-9 flex flex-wrap items-center gap-2.5" {...item(4)}>
              <a href={meta.cvPath} download className="btn-primary">
                <FileDown size={16} strokeWidth={2} aria-hidden="true" />
                <span>{t.nav.downloadCv}</span>
              </a>
              <SmartLink href={meta.githubUrl} icon={Github} ariaLabel="GitHub">
                GitHub
              </SmartLink>
              <SmartLink href={meta.linkedinUrl} icon={Linkedin} ariaLabel="LinkedIn">
                LinkedIn
              </SmartLink>

              {/* Email split-button */}
              <div className="flex items-stretch">
                <a
                  href={`mailto:${meta.email}`}
                  className="btn-ghost rounded-r-none border-r-0"
                  aria-label={`${ui.email}: ${meta.email}`}
                >
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{ui.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`btn-ghost rounded-l-none px-3 ${copied ? 'border-signal/50 text-signal' : ''}`}
                  aria-label={copied ? t.hero.copied : t.hero.copyEmail}
                  title={t.hero.copyEmail}
                >
                  {copied ? (
                    <Check size={15} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span className="hidden font-mono text-[11px] tracking-wide sm:inline">
                    {copied ? t.hero.copied : t.hero.copyEmail}
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Meta strip */}
            <motion.dl
              className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-sm border border-hair bg-hair sm:grid-cols-3"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
              {...item(5)}
            >
              <div className="bg-mask/90 px-4 py-3">
                <dt className="mono-label text-[10px] text-faint">{ui.location}</dt>
                <dd className="mt-1.5 font-mono text-[12px] text-ink">{meta.location}</dd>
              </div>
              <div className="bg-mask/90 px-4 py-3">
                <dt className="mono-label text-[10px] text-faint">COORD</dt>
                <dd className="mt-1.5 font-mono text-[12px] text-ink tabular">39.93°N 32.86°E</dd>
              </div>
              <div className="col-span-2 min-w-0 bg-mask/90 px-4 py-3 sm:col-span-1">
                <dt className="mono-label text-[10px] text-faint">{ui.contact}</dt>
                <dd className="mt-1.5 truncate font-mono text-[12px] text-ink">{meta.email}</dd>
              </div>
            </motion.dl>
          </div>

          {/* Right column — spec card */}
          <motion.div
            className="min-w-0 lg:col-span-5 lg:pt-2"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
          >
            <SpecCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
