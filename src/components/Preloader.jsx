import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STAGES = [
  { pct: 10, quote: '“ Consulting My Brain Cells “' },
  { pct: 35, quote: '“ Cooking up a response “' },
  { pct: 85, quote: '“ Almost worth the wait “' },
  { pct: 100, quote: '“ Ready to ship “' }
];

export default function Preloader({ onComplete }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('rk_preloader_done')) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const t1 = setTimeout(() => setStageIndex(1), 350);
    const t2 = setTimeout(() => setStageIndex(2), 750);
    const t3 = setTimeout(() => setStageIndex(3), 1150);
    const t4 = setTimeout(() => {
      sessionStorage.setItem('rk_preloader_done', '1');
      setVisible(false);
      onComplete?.();
    }, 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [visible, onComplete]);

  const stage = STAGES[stageIndex] || STAGES[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none"
          style={{
            backgroundImage: 'linear-gradient(90.48deg, rgb(0, 0, 0) 16.36%, rgb(138, 12, 12) 99.8%)'
          }}
        >
          <div className="w-full max-w-[454px] flex flex-col items-center text-center">
            <motion.div
              key={stage.pct}
              initial={{ opacity: 0.6, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="font-display text-[76px] sm:text-[88px] leading-none text-white"
            >
              {stage.pct}%
            </motion.div>

            <div className="mt-2 font-heading font-medium text-[22px] sm:text-[25px] tracking-[1.25px] text-white uppercase">
              RATNAKUMAR A
            </div>

            <div className="mt-6 w-full h-[9px] rounded-full bg-[#3c3c3c] shadow-[0_4px_4px_rgba(0,0,0,0.25)] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  backgroundImage: 'linear-gradient(to right, #e6192e, #5b0006)'
                }}
                initial={{ width: '8%' }}
                animate={{ width: `${stage.pct}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <motion.p
              key={stage.quote}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="mt-6 font-heading text-lg sm:text-[22px] text-[#ffd454] tracking-[0.7px]"
            >
              {stage.quote}
            </motion.p>

            <button
              type="button"
              onClick={() => {
                sessionStorage.setItem('rk_preloader_done', '1');
                setVisible(false);
                onComplete?.();
              }}
              className="mt-8 text-[11px] uppercase tracking-[1.5px] text-white/45 hover:text-white/80 transition-colors"
            >
              Skip →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
