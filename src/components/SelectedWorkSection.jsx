import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Reveal, staggerContainer, staggerItem } from './Motion';

const CARD_AMBIENT_BG = {
  care_space:
    'radial-gradient(circle at 55% 42%, rgba(124, 58, 237, 0.28), rgba(14, 12, 26, 0.96) 72%)',
  reclaimz:
    'radial-gradient(circle at 50% 38%, rgba(14, 165, 233, 0.24), rgba(9, 17, 30, 0.96) 72%)',
  nextbiller:
    'radial-gradient(circle at 60% 35%, rgba(230, 25, 46, 0.34), rgba(20, 7, 8, 0.96) 72%)',
  nexus_2027:
    'radial-gradient(circle at 52% 40%, rgba(249, 115, 22, 0.26), rgba(14, 10, 12, 0.97) 72%)'
};

function ShippedProjectCard({ project, onSelect }) {
  const ambientBg =
    CARD_AMBIENT_BG[project.id] ||
    'radial-gradient(circle at 50% 40%, rgba(230, 25, 46, 0.26), rgba(12, 8, 9, 0.96) 74%)';

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
      whileTap={{ scale: 0.985 }}
      tabIndex={0}
      role="button"
      aria-label={`${project.displayTitle || project.name} - View project details`}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative h-[360px] sm:h-[395px] rounded-[16px] overflow-hidden cursor-pointer border border-zinc-900/15 dark:border-white/[0.1] hover:border-[#e6192e]/80 bg-[#0d0809] shadow-[0_22px_50px_-18px_rgba(17,11,12,0.28)] dark:shadow-[0_26px_60px_-18px_rgba(0,0,0,0.88)] hover:shadow-[0_24px_56px_-12px_rgba(230,25,46,0.3)] transition-colors duration-300"
      style={{ backgroundImage: ambientBg }}
    >
      {/* Top-Right Feature Pills (matching Figma 3-pill strip) */}
      <div className="absolute top-3.5 right-3.5 z-20 flex flex-wrap justify-end gap-1.5 max-w-[88%]">
        {(project.badges || []).slice(0, 3).map((badge) => (
          <span
            key={badge}
            className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 font-heading font-medium text-[10px] tracking-[0.03em] text-white/90"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Studio Visual Stage */}
      <div className="relative w-full h-full flex items-center justify-center px-4 pt-12 pb-16">
        {project.id === 'nexus_2027' ? (
          <img
            src={project.image}
            alt={`${project.displayTitle || project.name} desktop and mobile preview`}
            loading="lazy"
            className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full flex flex-col items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            {/* Laptop Screen Frame */}
            <div className="relative w-full max-w-[270px] rounded-t-[10px] bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-950 p-[5px] pt-[8px] border border-white/20 shadow-[0_20px_42px_rgba(0,0,0,0.8)]">
              <div className="w-1 h-1 rounded-full bg-zinc-400/75 mx-auto mb-[4px]" />
              <div className="w-full aspect-[16/10] rounded-[3px] overflow-hidden bg-zinc-950 border border-white/10">
                <img
                  src={project.image}
                  alt={`${project.displayTitle || project.name} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            {/* Laptop Base */}
            <div className="relative w-[290px] max-w-[96%] h-[9px] rounded-b-[8px] bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-[0_8px_18px_rgba(0,0,0,0.65)] flex items-start justify-center">
              <div className="w-10 h-[3px] rounded-b-sm bg-zinc-700/75" />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Dark Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/95 via-black/55 to-transparent"
      />

      {/* Minimalist Bottom-Left Title + Arrow (matching Figma screenshot) */}
      <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 font-heading font-bold text-[13.5px] sm:text-[14px] tracking-[1px] uppercase text-white group-hover:text-[#ffd454] transition-colors">
          <span>{project.displayTitle || project.name}</span>
          <ArrowUpRight
            className="w-4 h-4 shrink-0 text-white/80 group-hover:text-[#ffd454] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWorkSection({ projects, onSelectProject }) {
  return (
    <section
      id="projects"
      className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] py-14 sm:py-16 lg:py-20"
    >
      <Reveal>
        <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-12 lg:mb-14">
          MY LATEST <span className="text-[#d91428] dark:text-[#ff1e1e]">SHIPPED PROJECTS</span>
        </h2>
      </Reveal>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {projects.map((proj) => (
          <ShippedProjectCard
            key={proj.id}
            project={proj}
            onSelect={onSelectProject}
          />
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#110b0c] hover:bg-[#e6192e] dark:bg-white/[0.06] dark:hover:bg-[#e6192e] border border-[#110b0c] dark:border-white/15 hover:border-[#e6192e] text-white font-heading font-bold text-[11px] uppercase tracking-[1.6px] shadow-md transition-colors"
        >
          <span>View All Projects</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
        </Link>
      </div>
    </section>
  );
}
