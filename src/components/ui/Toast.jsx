import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export default function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(onDone, 2400);
    return () => window.clearTimeout(id);
  }, [toast, onDone]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            className="pointer-events-auto flex max-w-full items-center gap-3 rounded-sm border border-hair2 bg-[#141418]/95 px-4 py-2.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur"
          >
            <span
              className={`grid h-5 w-5 shrink-0 place-items-center rounded-sm border ${
                toast.tone === 'error' ? 'border-red-500/40 text-red-400' : 'border-signal/40 text-signal'
              }`}
            >
              {toast.tone === 'error' ? <X size={12} strokeWidth={2.5} /> : <Check size={12} strokeWidth={2.5} />}
            </span>
            <span className="font-mono text-[12px] tracking-wide text-ink">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
