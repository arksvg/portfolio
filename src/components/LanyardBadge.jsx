import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/resume';
import { useTheme } from '../context/ThemeContext';

export default function LanyardBadge() {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: -36, rotate: -6 }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: [-2.2, 2.2, -2.2]
      }}
      transition={{
        opacity: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        y: { type: 'spring', stiffness: 180, damping: 16 },
        rotate: {
          repeat: Infinity,
          duration: 5.5,
          ease: 'easeInOut'
        }
      }}
      whileHover={{
        rotate: 0,
        scale: 1.03,
        y: 4,
        transition: { type: 'spring', stiffness: 320, damping: 20 }
      }}
      whileTap={{ scale: 0.98 }}
      style={{ transformOrigin: 'top center' }}
      className="relative flex flex-col items-center select-none cursor-grab active:cursor-grabbing"
    >
      {/* Crimson woven lanyard strap */}
      <div className="w-11 h-24 bg-gradient-to-b from-[#5b0006] via-[#9e0b16] to-[#7c060e] border-x border-white/10 shadow-lg flex items-end justify-center pb-2">
        <span className="text-[9px] font-display tracking-[0.2em] text-white/65">NEXTURN</span>
      </div>

      {/* Metal Clasp */}
      <div className="w-7 h-5 -mt-1 rounded-sm bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-500 border border-white/40 shadow-md z-10 flex items-center justify-center">
        <div className="w-3 h-2 rounded-xs bg-zinc-800/80" />
      </div>

      {/* Badge Card */}
      <div
        className={`relative -mt-1.5 w-[210px] sm:w-[230px] rounded-[16px] p-2 backdrop-blur-md transition-colors duration-300 ${
          isDark
            ? 'bg-[#161a24]/90 border border-white/20 shadow-[0_24px_50px_rgba(0,0,0,0.85)]'
            : 'bg-white/95 border border-white shadow-[0_24px_50px_rgba(0,0,0,0.45)]'
        }`}
      >
        {/* Card Slot Cutout */}
        <div
          className={`mx-auto w-12 h-2 rounded-full mb-2 border ${
            isDark ? 'bg-[#090404] border-white/15' : 'bg-zinc-200 border-zinc-300'
          }`}
        />

        {/* Inner Graphic Card */}
        <div
          className={`relative rounded-[11px] overflow-hidden border transition-colors duration-300 ${
            isDark ? 'bg-[#0e0405] border-white/10' : 'bg-[#fbf9f8] border-zinc-900/10'
          }`}
        >
          {/* Crimson Web/Radial Backdrop */}
          <div
            className="relative h-[165px] overflow-hidden"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 70% 25%, rgba(230,25,46,0.42), rgba(14,4,5,0.96) 72%)'
                : 'radial-gradient(circle at 72% 28%, rgba(230,25,46,0.18), rgba(248,246,245,0.98) 74%)'
            }}
          >
            {/* Subtle geometric lines */}
            <svg
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full ${isDark ? 'opacity-25' : 'opacity-20'}`}
              viewBox="0 0 220 170"
              fill="none"
            >
              <path d="M0 40 L220 120 M0 110 L220 30 M110 0 L110 170 M30 0 L190 170" stroke="#e6192e" strokeWidth="0.8" />
              <circle cx="155" cy="55" r="45" stroke="#e6192e" strokeWidth="0.8" />
              <circle cx="155" cy="55" r="75" stroke="#e6192e" strokeWidth="0.6" />
            </svg>

            <div className="relative z-10 p-3 flex flex-col justify-between h-full">
              <div
                className={`text-[7px] font-heading font-semibold tracking-[0.14em] uppercase leading-[1.45] max-w-[80px] ${
                  isDark ? 'text-white/75' : 'text-zinc-800/80'
                }`}
              >
                Code<br />Builds<br />Better<br />Tomorrows
              </div>
            </div>

            {/* Ratnakumar Portrait Cutout */}
            <img
              src="/assets/profile_photo_nobg.png"
              alt={profile.name}
              className={`absolute right-[-12px] bottom-0 h-[155px] w-auto object-contain object-bottom ${
                isDark ? 'drop-shadow-[0_6px_14px_rgba(0,0,0,0.8)]' : 'drop-shadow-[0_6px_12px_rgba(18,9,10,0.22)]'
              }`}
            />
          </div>

          {/* Card Footer Info */}
          <div
            className={`relative px-3.5 py-3 border-t transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-br from-[#140708] to-[#0a0404] border-[#e6192e]/50'
                : 'bg-gradient-to-br from-white to-rose-50/60 border-[#e6192e]/35'
            }`}
          >
            <div className="flex items-end justify-between gap-2">
              <div>
                <div
                  className={`font-display text-[22px] leading-[0.95] tracking-wide ${
                    isDark ? 'text-white' : 'text-[#12090a]'
                  }`}
                >
                  RATNAKUMAR
                  <br />
                  A.
                </div>
                <div
                  className={`mt-1 text-[9px] font-heading font-medium ${
                    isDark ? 'text-white/75' : 'text-zinc-600'
                  }`}
                >
                  Cloud Engineer III • Fullstack
                </div>
              </div>
              <div className="font-script text-lg text-[#e6192e] -rotate-12 pr-1">
                Ratna
              </div>
            </div>

            <div
              className={`mt-2.5 pt-2 border-t flex items-center justify-between gap-2 ${
                isDark ? 'border-white/10' : 'border-zinc-900/10'
              }`}
            >
              <span
                className={`text-[7px] uppercase tracking-[0.1em] leading-tight ${
                  isDark ? 'text-white/50' : 'text-zinc-500'
                }`}
              >
                Engineering Scalable<br />Web &amp; Cloud Systems
              </span>
              <div className="flex flex-col items-end">
                {/* Barcode */}
                <div
                  className="w-12 h-3.5 opacity-85"
                  style={{
                    backgroundImage: isDark
                      ? 'repeating-linear-gradient(90deg, #fff 0px, #fff 1.5px, transparent 1.5px, transparent 3px, #fff 3px, #fff 4px, transparent 4px, transparent 6px)'
                      : 'repeating-linear-gradient(90deg, #12090a 0px, #12090a 1.5px, transparent 1.5px, transparent 3px, #12090a 3px, #12090a 4px, transparent 4px, transparent 6px)'
                  }}
                />
                <span
                  className={`text-[6.5px] font-mono tracking-widest mt-0.5 ${
                    isDark ? 'text-white/55' : 'text-zinc-500'
                  }`}
                >
                  ID • 272
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
