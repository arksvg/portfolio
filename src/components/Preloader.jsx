import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CRITICAL_ASSETS = [
  '/assets/figma/hero_suit_bg.jpg',
  '/assets/profile_photo_nobg.png',
  '/assets/header-avatar.png',
  '/assets/figma/waving_hand.png'
];

function getStatusQuote(pct, netLabel) {
  if (pct < 30) return `Initializing ${netLabel ? `${netLabel} ` : ''}session…`;
  if (pct < 65) return 'Loading fonts & studio visuals…';
  if (pct < 95) return 'Assembling fullstack showcase…';
  return 'Ready to ship';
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
  const [progress, setProgress] = useState(8);
  const [loadedCount, setLoadedCount] = useState(0);
  const [netLabel, setNetLabel] = useState('');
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
    const conn =
      typeof navigator !== 'undefined'
        ? navigator.connection || navigator.mozConnection || navigator.webkitConnection
        : null;
    if (conn?.effectiveType) {
      setNetLabel(conn.effectiveType.toUpperCase());
    }

    let completed = 0;
    const markStep = () => {
      completed += 1;
      setLoadedCount(completed);
      const targetPct = Math.min(96, Math.round(12 + (completed / totalSteps) * 84));
      setProgress((prev) => Math.max(prev, targetPct));
    };

    // 1. Document load readiness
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

    // 2. Web fonts readiness
    const fontsPromise = (document.fonts?.ready || Promise.resolve())
      .then(markStep)
      .catch(markStep);

    // 3. Critical Hero image assets
    const assetPromises = CRITICAL_ASSETS.map((src) => preloadImage(src).then(markStep));

    // Gentle trickle while slow networks wait for assets
    const trickleTimer = setInterval(() => {
      setProgress((prev) => (prev < 92 ? prev + 1 : prev));
    }, 180);

    // Safety cap so unreachable assets never lock the preloader
    const safetyTimeout = setTimeout(() => {
      finish();
    }, 5000);

    // Minimum brief visual polish (380ms) on instant cache hits
    const minPolish = new Promise((r) => setTimeout(r, 380));

    Promise.all([docPromise, fontsPromise, ...assetPromises, minPolish]).then(() => {
      finish();
    });

    return () => {
      clearInterval(trickleTimer);
      clearTimeout(safetyTimeout);
    };
  }, []);

  const quote = getStatusQuote(progress, netLabel);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none overflow-hidden bg-[#0a0404]"
        >
          {/* Ambient Crimson Studio Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 60% at 50% 45%, rgba(138, 12, 12, 0.55) 0%, rgba(36, 4, 6, 0.85) 52%, #0a0404 100%)'
            }}
          />

          {/* Subtle Rotating Crest Ring */}
          <div className="relative z-10 w-full max-w-[420px] rounded-3xl p-8 sm:p-10 backdrop-blur-2xl bg-white/[0.04] border border-white/[0.12] shadow-[0_30px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] flex flex-col items-center text-center">
            <div className="relative w-16 h-16 mb-5 flex items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3.2, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-white/10 border-t-[#e6192e] border-r-[#ffd454]/70"
              />
              <span className="font-display text-2xl tracking-wider text-white">
                R<span className="text-[#e6192e]">.</span>
              </span>
            </div>

            <div className="font-display text-[68px] sm:text-[78px] leading-none text-white tabular-nums">
              {progress}%
            </div>

            <div className="mt-1.5 font-heading font-bold text-sm sm:text-base tracking-[3px] text-white/90 uppercase">
              RATNAKUMAR A
            </div>

            {/* Progress Track with Shimmer Glow */}
            <div className="mt-6 w-full h-[7px] rounded-full bg-white/[0.08] overflow-hidden p-[1px] border border-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #e6192e 0%, #ff4757 60%, #ffd454 100%)'
                }}
                initial={{ width: '8%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between w-full text-[11px] font-heading text-white/55">
              <span className="text-[#ffd454] font-medium truncate">{quote}</span>
              <span className="shrink-0 tabular-nums ml-2">
                {netLabel ? `${netLabel} · ` : ''}{loadedCount}/{totalSteps}
              </span>
            </div>

            <button
              type="button"
              onClick={finish}
              className="mt-6 px-3.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[10.5px] font-heading uppercase tracking-[1.6px] text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              Skip →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
