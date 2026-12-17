import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, PackageOpen, RotateCcw } from 'lucide-react';
import { Reveal, EASE_OUT } from './Motion';

const STACK_TOOLS = [
  // Outer Arch (11 tools)
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    bg: '#0d1b2a',
    x: 83,
    y: 371,
    note: 'Core library for scalable healthcare, fintech, and enterprise web interfaces.',
    iconSrc: '/assets/stack/react.svg'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
    bg: '#007acc',
    x: 79,
    y: 286,
    note: 'Strict type safety across complex RTK Query pipelines and AG Grid data tables.',
    iconSrc: '/assets/stack/typescript.svg'
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend',
    bg: '#ffffff',
    x: 119,
    y: 205,
    note: 'Object-oriented backend engineering, clean business logic, and API performance tuning.',
    iconSrc: '/assets/stack/java.svg'
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    category: 'Microservices',
    bg: '#142611',
    x: 199,
    y: 138,
    note: 'Production REST microservices, JPA/Hibernate persistence, and role-based security.',
    iconSrc: '/assets/stack/springboot.svg'
  },
  {
    id: 'redux',
    name: 'Redux',
    category: 'State',
    bg: '#ffffff',
    x: 316,
    y: 91,
    note: 'Predictable global state & RTK Query caching for real-time healthcare dashboards.',
    iconSrc: '/assets/stack/redux.svg'
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Framework',
    bg: '#ffffff',
    x: 450,
    y: 75,
    note: 'Fast SSR/SSG web apps, clean routing, and SEO-ready modern React experiences.',
    iconSrc: '/assets/stack/nextjs.svg'
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    category: 'Styling',
    bg: '#0f172a',
    x: 584,
    y: 91,
    note: 'Rapid design-system tokens, responsive grids, and crisp dark/light theme surfaces.',
    iconSrc: '/assets/stack/tailwind.svg'
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI/UX',
    bg: '#1E1E1E',
    x: 701,
    y: 138,
    note: 'Where every screen begins: user flows, component systems, and visual prototypes.',
    iconSrc: '/assets/stack/figma.svg'
  },
  {
    id: 'gemini',
    name: 'Gemini AI',
    category: 'AI / LLM',
    bg: '#131722',
    x: 781,
    y: 205,
    note: 'Powers automated SOW contract extraction, financial checks, and smart summaries.',
    iconSrc: '/assets/stack/gemini.svg'
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Partner',
    bg: '#D97757',
    x: 821,
    y: 286,
    note: 'Architecture brainstorming, code reviews, and pressure-testing complex edge cases.',
    iconSrc: '/assets/stack/claude.svg'
  },
  {
    id: 'github',
    name: 'GitHub CI',
    category: 'DevOps',
    bg: '#0f172a',
    x: 817,
    y: 371,
    note: 'Automated GitHub Actions build, lint, test, and zero-downtime cloud releases.',
    iconSrc: '/assets/stack/githubactions.svg'
  },

  // Inner Arch (5 tools)
  {
    id: 'mui',
    name: 'Material UI',
    category: 'UI Kit',
    bg: '#ffffff',
    x: 233,
    y: 275,
    note: 'Enterprise component system customized for consistent healthcare & fintech apps.',
    iconSrc: '/assets/stack/mui.svg'
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    bg: '#0d2b1c',
    x: 305,
    y: 196,
    note: 'Flexible NoSQL document schemas for billing records, logs, and AI extractions.',
    iconSrc: '/assets/stack/mongodb.svg'
  },
  {
    id: 'mediapipe',
    name: 'MediaPipe',
    category: 'Vision AI',
    bg: '#0c1c20',
    x: 450,
    y: 160,
    note: '33-point landmark pose & gesture tracking rendered smoothly on HTML5 Canvas.',
    iconSrc: '/assets/stack/mediapipe.svg'
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    bg: '#ffffff',
    x: 595,
    y: 196,
    note: 'Relational integrity, indexed queries, and JPA/Hibernate entity tuning.',
    iconSrc: '/assets/stack/mysql.svg'
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'API QA',
    bg: '#ffffff',
    x: 667,
    y: 275,
    note: 'Contract testing, Swagger verification, and latency profiling across endpoints.',
    iconSrc: '/assets/stack/postman.svg'
  }
];

const CONFETTI_PARTICLES = [
  { x0: -50, x1: -140, y1: -190, delay: 0, color: '#e6192e', size: 7 },
  { x0: -25, x1: -85, y1: -230, delay: 0.08, color: '#ffd454', size: 6 },
  { x0: 0, x1: -15, y1: -250, delay: 0.04, color: '#ffffff', size: 5 },
  { x0: 15, x1: 30, y1: -245, delay: 0.12, color: '#ffd454', size: 7 },
  { x0: 35, x1: 95, y1: -225, delay: 0.06, color: '#e6192e', size: 6 },
  { x0: 55, x1: 145, y1: -185, delay: 0.1, color: '#ff6b4a', size: 7 },
  { x0: -40, x1: -175, y1: -135, delay: 0.14, color: '#ffd454', size: 5 },
  { x0: 42, x1: 175, y1: -140, delay: 0.16, color: '#ffffff', size: 5 }
];

export default function StackUnwrapSection() {
  const [unwrapped, setUnwrapped] = useState(false);
  const [activeTool, setActiveTool] = useState(null);

  const toggleUnwrap = () => {
    setUnwrapped((prev) => {
      if (prev) setActiveTool(null);
      return !prev;
    });
  };

  const originX = 450;
  const originY = 335;

  return (
    <section
      id="stack"
      aria-label="My stack"
      className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] py-14 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <p className="inline-flex items-center gap-2 font-heading font-bold text-[11px] uppercase tracking-[2.4px] text-[#b45309] dark:text-[#ffd454]">
            <Sparkles className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" />
            <span>My Stack</span>
          </p>

          <h2 className="mt-3 font-display text-[42px] sm:text-[58px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white">
            EVERYTHING I KNOW,{' '}
            <span className="relative inline-block text-[#d91428] dark:text-[#ff1e1e]">
              UNWRAPPED.
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-[5px] rounded-full bg-[#ffd454]/70 dark:bg-[#ffd454]/45 -z-10"
              />
            </span>
          </h2>

          <p className="mt-4 font-heading text-sm sm:text-[16px] leading-[26px] text-zinc-600 dark:text-[#aba9a9]">
            {STACK_TOOLS.length} tools and technologies I build with daily — from the first wireframe to cloud production.
          </p>
        </div>
      </Reveal>

      {/* Interactive Desktop Gift Stage (>= 768px) */}
      <div className="hidden md:block mt-8 relative max-w-[920px] mx-auto">
        <div className="relative w-full aspect-[900/460] select-none">
          {/* Warm Crimson/Gold Radial Glow + Beam behind box */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: unwrapped ? 0.95 : 0.18,
              scale: unwrapped ? 1.05 : 0.7
            }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="pointer-events-none absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 w-[56%] h-[68%] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,212,84,0.34) 0%, rgba(230,25,46,0.24) 45%, rgba(230,25,46,0) 76%)'
            }}
          />

          {/* Confetti Particles */}
          <AnimatePresence>
            {unwrapped &&
              CONFETTI_PARTICLES.map((p, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  initial={{ opacity: 0, x: p.x0, y: 0, scale: 0.3 }}
                  animate={{
                    opacity: [0, 1, 0.9, 0],
                    x: p.x1,
                    y: p.y1,
                    scale: [0.4, 1.15, 0.85],
                    rotate: idx % 2 === 0 ? 160 : -160
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.35, delay: p.delay, ease: EASE_OUT }}
                  className="pointer-events-none absolute left-1/2 top-[66%] rounded-full z-10"
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color
                  }}
                />
              ))}
          </AnimatePresence>

          {/* Connecting Curved Strings SVG */}
          <svg
            viewBox="0 0 900 460"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-10"
          >
            {STACK_TOOLS.map((tool, i) => {
              const ctrlX = (originX + tool.x) / 2;
              const ctrlY = Math.min(originY, tool.y) - 24;
              const isHighlighted = activeTool?.id === tool.id;
              return (
                <motion.path
                  key={tool.id}
                  d={`M ${originX} ${originY} Q ${ctrlX} ${ctrlY} ${tool.x} ${tool.y}`}
                  fill="none"
                  stroke={isHighlighted ? '#e6192e' : 'currentColor'}
                  strokeWidth={isHighlighted ? 2.2 : 1.2}
                  strokeDasharray="4 4"
                  className={
                    isHighlighted
                      ? 'text-[#e6192e]'
                      : 'text-zinc-900/20 dark:text-white/20'
                  }
                  initial={false}
                  animate={{
                    pathLength: unwrapped ? 1 : 0,
                    opacity: unwrapped ? (isHighlighted ? 0.95 : 0.65) : 0
                  }}
                  transition={{
                    duration: 0.45,
                    delay: unwrapped ? 0.08 + i * 0.02 : 0,
                    ease: EASE_OUT
                  }}
                />
              );
            })}
          </svg>

          {/* Blooming Tool Badges Ring */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {STACK_TOOLS.map((tool, i) => {
              const isSelected = activeTool?.id === tool.id;
              return (
                <motion.button
                  key={tool.id}
                  type="button"
                  onMouseEnter={() => unwrapped && setActiveTool(tool)}
                  onMouseLeave={() => setActiveTool(null)}
                  onFocus={() => unwrapped && setActiveTool(tool)}
                  onBlur={() => setActiveTool(null)}
                  onClick={() => unwrapped && setActiveTool((prev) => (prev?.id === tool.id ? null : tool))}
                  aria-label={`${tool.name}: ${tool.note}`}
                  style={{
                    left: `${(tool.x / 900) * 100}%`,
                    top: `${(tool.y / 460) * 100}%`,
                    pointerEvents: unwrapped ? 'auto' : 'none'
                  }}
                  initial={false}
                  animate={
                    unwrapped
                      ? {
                          opacity: 1,
                          scale: isSelected ? 1.15 : 1,
                          x: '-50%',
                          y: '-50%'
                        }
                      : {
                          opacity: 0,
                          scale: 0.2,
                          x: '-50%',
                          y: '-10%'
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 280,
                    damping: 20,
                    delay: unwrapped ? i * 0.022 : 0
                  }}
                  className="group absolute flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`w-11 h-11 lg:w-12 lg:h-12 rounded-2xl p-2 flex items-center justify-center border transition-all duration-200 shadow-lg ${
                      isSelected
                        ? 'border-[#ffd454] ring-2 ring-[#e6192e]/60 shadow-[0_10px_26px_rgba(230,25,46,0.42)]'
                        : 'border-white/25 group-hover:border-[#ffd454]/80 group-hover:-translate-y-1 shadow-[0_10px_24px_rgba(10,4,4,0.25)]'
                    }`}
                    style={{ background: tool.bg }}
                  >
                    <img
                      src={tool.iconSrc}
                      alt={tool.name}
                      className="w-full h-full object-contain"
                      draggable={false}
                    />
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-heading font-semibold tracking-wide whitespace-nowrap bg-white/90 dark:bg-[#160a0b]/90 text-zinc-900 dark:text-white/90 border border-zinc-900/10 dark:border-white/15 shadow-xs">
                    {tool.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive 3D Crimson & Gold Gift Box */}
          <motion.button
            type="button"
            onClick={toggleUnwrap}
            aria-expanded={unwrapped}
            aria-label={unwrapped ? 'Wrap stack box back' : 'Click to unwrap my tech stack'}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            animate={{ y: unwrapped ? 18 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="absolute left-1/2 top-[67%] -translate-x-1/2 -translate-y-1/2 z-30 w-[190px] h-[190px] lg:w-[215px] lg:h-[215px] cursor-pointer focus:outline-none group"
          >
            <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="rkBoxFront" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3c0d12" />
                  <stop offset="100%" stopColor="#190508" />
                </linearGradient>
                <linearGradient id="rkBoxSide" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1a0507" />
                  <stop offset="100%" stopColor="#0a0203" />
                </linearGradient>
                <linearGradient id="rkLidFront" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#531219" />
                  <stop offset="100%" stopColor="#2e090d" />
                </linearGradient>
                <linearGradient id="rkLidTop" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#69151e" />
                  <stop offset="100%" stopColor="#420c12" />
                </linearGradient>
                <linearGradient id="rkGoldH" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#c79b52" />
                  <stop offset="35%" stopColor="#ffe599" />
                  <stop offset="65%" stopColor="#e3b65e" />
                  <stop offset="100%" stopColor="#b08236" />
                </linearGradient>
                <linearGradient id="rkGoldV" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffe599" />
                  <stop offset="100%" stopColor="#b8893c" />
                </linearGradient>
                <radialGradient id="rkInnerGlow" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="#fff6d6" />
                  <stop offset="50%" stopColor="#ffd454" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#e6192e" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Floor shadow */}
              <ellipse cx="152" cy="288" rx="126" ry="11" fill="#0a0203" opacity="0.28" />

              {/* Box Interior Cavity */}
              <path d="M40 132 L100 108 L262 108 L202 132 Z" fill="#090203" />

              {/* Inner Warm Glow when unwrapped */}
              <motion.ellipse
                cx="152"
                cy="118"
                rx="118"
                ry="54"
                fill="url(#rkInnerGlow)"
                animate={{ opacity: unwrapped ? 0.95 : 0 }}
                transition={{ duration: 0.45 }}
              />

              {/* Box Right Side + Front */}
              <path d="M202 132 L262 108 L262 256 L202 282 Z" fill="url(#rkBoxSide)" />
              <rect x="40" y="132" width="162" height="150" fill="url(#rkBoxFront)" />
              <rect x="110" y="132" width="22" height="150" fill="url(#rkGoldH)" />
              <path d="M226 122.4 L240 116.8 L240 264.8 L226 270.4 Z" fill="#b08236" />
              <path d="M40 132h162" stroke="#78202a" strokeWidth="1.2" />

              {/* Animated Lid */}
              <motion.g
                animate={
                  unwrapped
                    ? { y: -56, x: -16, rotate: -14, opacity: 0.92 }
                    : { y: 0, x: 0, rotate: 0, opacity: 1 }
                }
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                style={{ originX: '40px', originY: '120px' }}
              >
                <path d="M30 104 L94 78 L272 78 L208 104 Z" fill="url(#rkLidTop)" />
                <path d="M104 104 L168 78 L190 78 L126 104 Z" fill="url(#rkGoldV)" />
                <path d="M46 97.5 L224 97.5 L238 91.8 L60 91.8 Z" fill="#f3cd7a" />
                <path d="M208 104 L272 78 L272 110 L208 136 Z" fill="#23070b" />
                <path d="M232 94.2 L246 88.5 L246 120.5 L232 126.2 Z" fill="#b08236" />
                <rect x="30" y="104" width="178" height="32" fill="url(#rkLidFront)" />
                <path d="M30 104.6h178" stroke="#962a35" strokeWidth="1.4" />
                <rect x="106" y="104" width="30" height="32" fill="url(#rkGoldH)" />

                {/* Ribbon Bow */}
                <g transform="translate(150 90)">
                  <path d="M0 0 C -12 -30, -58 -40, -62 -16 C -64 -2, -30 4, 0 0 Z" fill="url(#rkGoldH)" />
                  <path d="M-2 -1 C -16 -18, -40 -24, -48 -14" fill="none" stroke="#9a702c" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
                  <path d="M0 0 C 12 -30, 58 -40, 62 -16 C 64 -2, 30 4, 0 0 Z" fill="url(#rkGoldH)" />
                  <path d="M2 -1 C 16 -18, 40 -24, 48 -14" fill="none" stroke="#9a702c" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
                  <path d="M-4 3 L-24 38 L-15 33 L-11 43 L4 5 Z" fill="#c79b52" />
                  <path d="M4 3 L22 36 L13 32 L9 42 L-4 5 Z" fill="#e3b65e" />
                  <rect x="-9" y="-7" width="18" height="13" rx="5" fill="#ffe599" stroke="#b08236" strokeWidth="1.5" />
                </g>

                {/* Monogram Gift Tag "R." */}
                <path d="M200 112 C 214 124, 222 140, 230 150" fill="none" stroke="#e3b65e" strokeWidth="1.5" />
                <g transform="translate(232 150) rotate(-14)">
                  <path d="M0 0 H34 L42 10 L34 20 H0 Z" fill="#fff7e6" stroke="#d9c6a1" strokeWidth="1" />
                  <circle cx="35" cy="10" r="2.4" fill="none" stroke="#c79b52" strokeWidth="1.2" />
                  <text x="15" y="14.5" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="12" fill="#531219">
                    R.
                  </text>
                </g>
              </motion.g>
            </svg>
          </motion.button>
        </div>

        {/* Bottom Caption / Active Tooltip & Tap Button */}
        <div className="mt-4 flex flex-col items-center gap-4">
          <div className="min-h-[68px] flex items-center justify-center w-full max-w-md">
            <AnimatePresence mode="wait">
              {unwrapped && activeTool ? (
                <motion.div
                  key={activeTool.id}
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="glass-panel rounded-2xl px-4 py-3 flex items-center gap-3.5 w-full shadow-lg border-[#e6192e]/30"
                  role="status"
                >
                  <span
                    className="w-9 h-9 rounded-xl p-1.5 flex items-center justify-center shrink-0 border border-white/20"
                    style={{ background: activeTool.bg }}
                  >
                    <img
                      src={activeTool.iconSrc}
                      alt={activeTool.name}
                      className="w-full h-full object-contain"
                      draggable={false}
                    />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-sm text-zinc-950 dark:text-white">
                        {activeTool.name}
                      </span>
                      <span className="text-[10px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#e6192e]/12 text-[#d91428] dark:text-[#ffd454]">
                        {activeTool.category}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-white/75 mt-0.5 leading-snug">
                      {activeTool.note}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.p
                  key={unwrapped ? 'hint-open' : 'hint-closed'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs sm:text-sm font-heading text-zinc-500 dark:text-white/55 text-center"
                >
                  {unwrapped
                    ? 'Hover or click any tool badge to see how I use it in production.'
                    : 'Click the gift box or tap below to unwrap my engineering & AI toolkit.'}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            onClick={toggleUnwrap}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="shimmer-btn h-[42px] px-6 text-white font-heading font-bold text-[11px] tracking-[1.6px] uppercase cursor-pointer"
          >
            {unwrapped ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Wrap Back</span>
              </>
            ) : (
              <>
                <PackageOpen className="w-4 h-4 text-[#ffd454]" />
                <span>Tap to Unwrap</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Interactive Gift Box + Clean Grid (< 768px) */}
      <div className="md:hidden mt-8 flex flex-col items-center gap-6">
        <button
          type="button"
          onClick={toggleUnwrap}
          className="shimmer-btn h-[44px] px-6 text-white font-heading font-bold text-[11px] tracking-[1.6px] uppercase cursor-pointer"
        >
          {unwrapped ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Wrap Back</span>
            </>
          ) : (
            <>
              <PackageOpen className="w-4 h-4 text-[#ffd454]" />
              <span>Tap to Unwrap ({STACK_TOOLS.length} Tools)</span>
            </>
          )}
        </button>

        <AnimatePresence>
          {unwrapped && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full space-y-4 overflow-hidden"
            >
              <div className="grid grid-cols-4 gap-3 pt-2">
                {STACK_TOOLS.map((tool, i) => {
                  const isSelected = activeTool?.id === tool.id;
                  return (
                    <motion.button
                      key={tool.id}
                      type="button"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.025 }}
                      onClick={() => setActiveTool(isSelected ? null : tool)}
                      className="flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <span
                        className={`w-12 h-12 rounded-2xl p-2 flex items-center justify-center border shadow-md ${
                          isSelected ? 'border-[#ffd454] ring-2 ring-[#e6192e]/60' : 'border-white/20'
                        }`}
                        style={{ background: tool.bg }}
                      >
                        <img
                          src={tool.iconSrc}
                          alt={tool.name}
                          className="w-full h-full object-contain"
                          draggable={false}
                        />
                      </span>
                      <span className="text-[10px] font-heading font-semibold text-zinc-800 dark:text-white/85 truncate max-w-full">
                        {tool.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {activeTool && (
                <div className="glass-panel rounded-2xl p-4 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading font-bold text-sm text-zinc-950 dark:text-white">
                      {activeTool.name}
                    </span>
                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#e6192e]/12 text-[#d91428] dark:text-[#ffd454]">
                      {activeTool.category}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-white/75 mt-1">
                    {activeTool.note}
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
