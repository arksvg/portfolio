import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { figmaProjects } from '../data/resume';
import { FigmaIcon } from '../components/Icons';
import ProjectModal from '../components/ProjectModal';
import { PageShell, staggerContainer, staggerItem, EASE_OUT } from '../components/Motion';

export default function Design() {
  const [selectedDesign, setSelectedDesign] = useState(null);

  return (
    <PageShell className="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-16">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
          UI/UX &amp; Product Design
        </div>
        <h1 className="font-display text-4xl sm:text-6xl tracking-[2px] text-[#12090a] dark:text-white uppercase">
          FIGMA PROTOTYPES &amp;{' '}
          <span className="text-[#d91428] dark:text-[#e6192e]">CASE STUDIES</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#c6c6c6] max-w-2xl leading-relaxed">
          Interactive prototypes, app redesign concepts, design systems, and user flows created in Figma.
        </p>
      </div>

      {/* Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {figmaProjects.map((item) => (
          <motion.div
            key={item.id}
            variants={staggerItem}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="group flex flex-col justify-between rounded-2xl overflow-hidden glass-surface"
          >
            {/* Image Banner */}
            <div
              onClick={() => setSelectedDesign(item)}
              className="relative h-56 overflow-hidden bg-zinc-900/95 dark:bg-black/75 cursor-pointer border-b border-zinc-900/10 dark:border-white/[0.07]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-zinc-100">
                <FigmaIcon className="w-3.5 h-3.5 text-[#ffd454]" />
                <span>{item.category}</span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div onClick={() => setSelectedDesign(item)} className="cursor-pointer flex-1 min-w-0">
                    <h3 className="text-lg font-bold font-heading text-zinc-950 dark:text-white group-hover:text-[#d91428] dark:group-hover:text-[#ffd454] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg glass-chip hover:bg-[#e6192e] text-zinc-600 dark:text-zinc-300 hover:text-white hover:border-[#e6192e] transition-colors shrink-0"
                    title="Open in Figma"
                  >
                    <ExternalLink size={15} strokeWidth={1.75} />
                  </a>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-zinc-900/10 dark:border-white/[0.07] flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5 max-w-[78%]">
                  {item.tags?.map((t, idx) => (
                    <span
                      key={idx}
                      className="font-medium text-[11px] px-2.5 py-0.5 rounded-md glass-chip text-zinc-700 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#d91428] dark:text-[#ffd454] hover:text-[#e6192e] transition-colors inline-flex items-center gap-1 shrink-0"
                >
                  <span>Figma</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <ProjectModal
        item={selectedDesign}
        onClose={() => setSelectedDesign(null)}
      />
    </PageShell>
  );
}
