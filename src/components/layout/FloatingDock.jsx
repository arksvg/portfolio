import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../../data/resume';

export default function FloatingDock() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const dockItems = [
    {
      label: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: '/assets/figma/dock_1.svg',
      hoverIcon: '/assets/figma/dock_h_1.svg',
      alt: 'Email'
    },
    {
      label: '@arksvg',
      href: profile.socials.instagram,
      icon: '/assets/figma/dock_2.svg',
      hoverIcon: '/assets/figma/dock_h_2.svg',
      alt: 'Instagram'
    },
    {
      label: 'GitHub',
      href: profile.socials.github,
      icon: '/assets/figma/dock_3.svg',
      hoverIcon: '/assets/figma/dock_h_3.svg',
      alt: 'GitHub'
    },
    {
      label: 'LinkedIn',
      href: profile.socials.linkedin,
      icon: '/assets/figma/dock_4.svg',
      hoverIcon: '/assets/figma/dock_h_4.svg',
      alt: 'LinkedIn'
    },
    {
      label: 'Download CV',
      href: profile.socials.resume,
      icon: '/assets/figma/dock_5.svg',
      hoverIcon: '/assets/figma/dock_h_5.svg',
      alt: 'Download CV'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.25 }}
      className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
    >
      <div
        className="backdrop-blur-[24px] backdrop-saturate-[185%] bg-[#110b0c]/92 dark:bg-gradient-to-br dark:from-white/[0.1] dark:to-[#0f0608]/75 border border-zinc-800/80 dark:border-white/[0.18] flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-[20px] shadow-[0_14px_34px_rgba(17,11,12,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.82),0_0_20px_rgba(232,0,26,0.28),inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors"
        aria-label="Quick contact dock"
      >
        {dockItems.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <motion.a
              key={item.alt}
              href={item.href}
              target={item.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              whileHover={{ y: -5, scale: 1.15 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              aria-label={item.alt}
              className={`relative flex items-center justify-center rounded-[10px] border w-[32px] h-[32px] transition-colors duration-200 ${
                isHovered
                  ? 'bg-[#e6192e] dark:bg-[#e8001a]/25 border-[#e6192e] shadow-[0_6px_16px_rgba(230,25,46,0.4)]'
                  : 'bg-white/[0.06] border-white/[0.1] hover:border-[#e6192e]/60'
              }`}
            >
              {/* Floating Tooltip above dock item */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.92 }}
                    transition={{ duration: 0.16 }}
                    className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-[6px] bg-zinc-950 dark:bg-black border border-white/15 shadow-[0_4px_8px_rgba(0,0,0,0.4)] whitespace-nowrap pointer-events-none"
                  >
                    <span className="font-heading font-bold text-[11px] tracking-[0.5px] text-white">
                      {item.label}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <img
                src={isHovered ? item.hoverIcon : item.icon}
                alt={item.alt}
                className="w-4 h-4 transition-all duration-200"
              />
            </motion.a>
          );
        })}
      </div>
    </motion.div>
  );
}
