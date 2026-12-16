import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { motifs } from '../Motifs';
import { EASE_OUT } from '../Motion';

export default function ProjectCard({ project, onSelect }) {
  const MotifComponent = project.motif ? motifs[project.motif] : null;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className="group relative h-full flex flex-col justify-between rounded-2xl overflow-hidden glass-surface"
    >
      {/* Top Banner */}
      {project.image ? (
        <div
          onClick={() => onSelect(project)}
          className={`relative h-52 flex items-center justify-center overflow-hidden ${project.bannerBg || 'bg-zinc-950/90'} cursor-pointer border-b border-zinc-900/10 dark:border-white/[0.07]`}
        >
          <img
            src={project.image}
            alt={project.title || project.name}
            className={`w-full h-full ${project.id === 'care_space' || project.objectFit === 'cover' ? 'object-cover p-0' : 'object-contain px-5 pb-4 pt-12'} transition-transform duration-500 group-hover:scale-105`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
          {(project.category || project.badge) && (
            <div className="absolute top-3 inset-x-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              {project.category && (
                <span className="px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10.5px] font-medium text-zinc-100 whitespace-nowrap shadow-sm">
                  {project.category}
                </span>
              )}
              {project.badge && (
                <span className="ml-auto px-2.5 py-0.5 rounded-full bg-[#e6192e] text-white text-[10.5px] font-semibold whitespace-nowrap shadow-[0_4px_16px_rgba(230,25,46,0.45)]">
                  {project.badge}
                </span>
              )}
            </div>
          )}
        </div>
      ) : project.motif && MotifComponent ? (
        <div
          onClick={() => onSelect(project)}
          className="relative h-52 flex items-center justify-center overflow-hidden bg-rose-50/80 dark:bg-[#120809] cursor-pointer border-b border-zinc-900/10 dark:border-white/[0.07]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,25,46,0.16),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(230,25,46,0.22),transparent_70%)]"
          />
          <MotifComponent className="relative w-36 h-36 opacity-90 group-hover:opacity-100 transition-opacity" />
          {project.category && (
            <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full glass-chip bg-white/85 dark:bg-black/60 text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
              {project.category}
            </span>
          )}
        </div>
      ) : null}

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div onClick={() => onSelect(project)} className="cursor-pointer flex-1 min-w-0">
              <h3 className="text-lg font-bold font-heading text-zinc-950 dark:text-white group-hover:text-[#d91428] dark:group-hover:text-[#ffd454] transition-colors line-clamp-1">
                {project.name || project.title}
              </h3>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1">
                {project.tagline || project.subtitle}
              </p>
            </div>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-[#110b0c] dark:bg-white/[0.06] border border-[#110b0c] dark:border-white/10 hover:bg-[#e6192e] text-white dark:text-zinc-300 hover:text-white hover:border-[#e6192e] transition-colors shrink-0"
                title="Open Live Website"
              >
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>
            ) : (
              <button
                onClick={() => onSelect(project)}
                className="p-1.5 rounded-lg bg-[#110b0c] dark:bg-white/[0.06] border border-[#110b0c] dark:border-white/10 hover:bg-[#e6192e] text-white dark:text-zinc-300 hover:text-white hover:border-[#e6192e] transition-colors shrink-0 cursor-pointer"
                title="View Case Study"
              >
                <Eye size={15} strokeWidth={1.75} />
              </button>
            )}
          </div>

          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-3.5 border-t border-zinc-900/[0.08] dark:border-white/[0.07] flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 max-w-[78%]">
            {(project.tech || project.tags)?.slice(0, 3).map((t) => (
              <span
                key={t}
                className="font-medium text-[11px] px-2.5 py-0.5 rounded-md glass-chip text-zinc-700 dark:text-zinc-300"
              >
                {t}
              </span>
            ))}
          </div>

          <button
            onClick={() => onSelect(project)}
            className="text-xs font-semibold text-[#d91428] dark:text-[#ffd454] hover:underline transition-colors shrink-0 cursor-pointer"
          >
            Details →
          </button>
        </div>
      </div>
    </motion.div>
  );
}
