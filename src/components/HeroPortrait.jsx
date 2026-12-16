import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/resume';
import { EASE_OUT } from './Motion';

export default function HeroPortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT }}
      className="relative w-full h-full min-h-[380px] sm:min-h-[430px] lg:min-h-[470px]"
    >
      {/* Subtle ambient cobalt aura */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_50%_40%,rgba(0,82,255,0.18),transparent_68%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(0,82,255,0.28),transparent_68%)] blur-2xl pointer-events-none"
      />

      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: 0.3, ease: EASE_OUT }}
        className="relative w-full h-full rounded-3xl glass-surface overflow-hidden flex items-end justify-center"
      >
        {/* Cobalt radial studio wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(0,82,255,0.14)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_28%,rgba(0,82,255,0.28)_0%,rgba(8,14,34,0.45)_50%,transparent_80%)] pointer-events-none"
        />

        {/* Subtle geometric glass arc behind subject */}
        <div
          aria-hidden="true"
          className="absolute top-[14%] w-[78%] aspect-square rounded-full border border-[#0052ff]/15 dark:border-[#3b82f6]/20 pointer-events-none"
        />

        {/* Top floating status chip */}
        <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-cobalt text-[11px] font-medium text-[#0052ff] dark:text-blue-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff] dark:bg-blue-400" />
            <span>{profile.company} · ACE III</span>
          </span>
          <span className="px-2.5 py-1 rounded-full glass-chip text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
            3+ Yrs Exp
          </span>
        </div>

        {/* Portrait Cutout */}
        <img
          src="/assets/profile_photo_nobg.png"
          alt={profile.name}
          className="relative z-10 w-[94%] sm:w-[92%] h-auto max-h-[88%] object-contain object-bottom translate-y-1 drop-shadow-[0_18px_36px_rgba(15,23,42,0.2)] dark:drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
          loading="eager"
          decoding="async"
        />

        {/* Grounding gradient fade matching active theme */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/80 via-white/25 to-transparent dark:from-[#04060d] dark:via-[#04060d]/60 dark:to-transparent z-20 pointer-events-none"
        />
      </motion.div>
    </motion.div>
  );
}
