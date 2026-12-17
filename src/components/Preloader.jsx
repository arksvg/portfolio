import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CRITICAL_ASSETS = [
  '/assets/figma/hero_suit_bg.jpg',
  '/assets/profile_photo_nobg.png',
  '/assets/header-avatar.png',
  '/assets/figma/waving_hand.png'
];

function getStageQuote(pct) {
  if (pct < 30) return '“ Consulting My Brain Cells “';
  if (pct < 65) return '“ Cooking up a response “';
  if (pct < 98) return '“ Almost worth the wait “';
  return '“ Ready to ship “';
}

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(10);
  const finishedRef = useRef(false);

  const totalSteps = CRITICAL_ASSETS.length + 2; // 4 hero assets + document.load + fonts.ready

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 280);
  };

  useEffect(() => {
    let completed = 0;
    const markStep = () => {
      completed += 1;
      const targetPct = Math.min(96, Math.round(10 + (completed / totalSteps) * 86));
      setProgress((prev) => Math.max(prev, targetPct));
    };

    const docPromise =
      document.readyState === 'complete'
        ? Promise.resolve().then(markStep)
        : new Promise((resolve) => {
            const onLoad = () => {
              window.removeEventListener('load', onLoad);
              markStep();
              resolve();
            };
            window.addEventListener('load', onLoad);
          });

    const fontsPromise = (document.fonts?.ready || Promise.resolve())
      .then(markStep)
      .catch(markStep);

    const assetPromises = CRITICAL_ASSETS.map((src) => preloadImage(src).then(markStep));

    const trickleTimer = setInterval(() => {
      setProgress((prev) => (prev < 92 ? prev + 1 : prev));
    }, 180);

    const safetyTimeout = setTimeout(() => {
      finish();
    }, 5000);

    const minPolish = new Promise((r) => setTimeout(r, 380));

    Promise.all([docPromise, fontsPromise, ...assetPromises, minPolish]).then(() => {
      finish();
    });

    return () => {
      clearInterval(trickleTimer);
      clearTimeout(safetyTimeout);
    };
  }, []);

  const quote = getStageQuote(progress);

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
            <div className="font-display text-[76px] sm:text-[88px] leading-none text-white tabular-nums">
              {progress}%
            </div>

            <div className="mt-2 font-heading font-medium text-[22px] sm:text-[25px] tracking-[1.25px] text-white uppercase">
              RATNAKUMAR A
            </div>

            <div className="mt-6 w-full h-[9px] rounded-full bg-[#3c3c3c] shadow-[0_4px_4px_rgba(0,0,0,0.25)] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  backgroundImage: 'linear-gradient(to right, #e6192e, #5b0006)'
                }}
                initial={{ width: '10%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <motion.p
              key={quote}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="mt-6 font-heading text-lg sm:text-[22px] text-[#ffd454] tracking-[0.7px]"
            >
              {quote}
            </motion.p>

            <button
              type="button"
              onClick={finish}
              className="mt-8 text-[11px] uppercase tracking-[1.5px] text-white/45 hover:text-white/80 transition-colors cursor-pointer"
            >
              Skip →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
