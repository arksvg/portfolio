import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { EASE_OUT } from './Motion';

export default function Toast({ toast, onClose }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className="fixed bottom-24 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl glass-crimson text-zinc-900 dark:text-white shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-[#d91428] dark:text-[#ffd454] shrink-0" strokeWidth={1.75} />
          <div className="text-xs font-medium">{toast.message}</div>
          <button
            onClick={onClose}
            className="p-1 ml-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white rounded-md transition-colors cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
