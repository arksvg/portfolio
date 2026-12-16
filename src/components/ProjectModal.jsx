import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, AlertCircle, Wrench } from 'lucide-react';
import { motifs } from './Motifs';
import { EASE_OUT } from './Motion';

export default function ProjectModal({ item, project, onClose }) {
  const data = item || project;
  const MotifComponent = data?.motif ? motifs[data.motif] : null;
  const rawExternal = data?.href || data?.link;
  const hostedLink = rawExternal && !/github\.com/i.test(rawExternal) ? rawExternal : null;

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="relative w-full max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col glass-panel text-zinc-900 dark:text-zinc-100 shadow-[0_24px_80px_rgba(0,0,0,0.45)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg glass-chip bg-white/85 dark:bg-black/75 hover:bg-[#e6192e] hover:border-[#e6192e] text-zinc-700 dark:text-zinc-300 hover:text-white transition-colors z-20 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <div className="modal-scroll overflow-y-auto flex-1 p-6 md:p-8">

            {/* Visual Banner */}
            {data.image ? (
              <div className={`relative w-full h-64 md:h-80 rounded-xl overflow-hidden ${data.bannerBg || 'bg-zinc-950'} border border-zinc-900/10 dark:border-white/[0.08] mb-6`}>
                <img
                  src={data.image}
                  alt={data.title || data.name}
                  className={`w-full h-full ${data.objectFit === 'cover' ? 'object-cover' : 'object-contain p-6'}`}
                />
                {data.category && (
                  <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/15 text-xs font-medium text-zinc-100">
                    {data.category}
                  </div>
                )}
                {data.badge && (
                  <div className="absolute top-3.5 right-14 px-2.5 py-1 rounded-lg bg-[#e6192e] text-white text-xs font-medium shadow-[0_4px_16px_rgba(230,25,46,0.45)]">
                    {data.badge}
                  </div>
                )}
              </div>
            ) : MotifComponent ? (
              <div className="relative w-full h-52 rounded-xl overflow-hidden bg-rose-50/80 dark:bg-[#120809] border border-zinc-900/10 dark:border-white/[0.08] mb-6 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,25,46,0.18),transparent_70%)]"
                />
                <MotifComponent className="relative w-36 h-36" />
                <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg glass-chip bg-white/85 dark:bg-black/60 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  {data.category || 'Client Work'}
                </div>
              </div>
            ) : null}

            {/* Header */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#d91428] dark:text-[#ffd454]">
                <span>{data.category || 'Project'}</span>
                {(data.tagline || data.subtitle) && <span className="text-zinc-500 dark:text-zinc-400">· {data.tagline || data.subtitle}</span>}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
                {data.name || data.title}
              </h2>
            </div>

            {/* Description */}
            <p className="mt-4 text-zinc-700 dark:text-zinc-300 text-sm md:text-base leading-relaxed">
              {data.description || data.text}
            </p>

            {/* Challenge */}
            {data.problem && (
              <div className="mt-5 p-4 rounded-xl glass-chip text-xs md:text-sm space-y-1">
                <div className="font-semibold text-[#d91428] dark:text-[#ffd454] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-[#e6192e]" strokeWidth={1.75} />
                  <span>Challenge</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{data.problem}</p>
              </div>
            )}

            {/* Features */}
            {data.features && data.features.length > 0 && (
              <div className="mt-5 space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Key Features &amp; Architecture
                </div>
                <div className="space-y-1.5">
                  {data.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#e6192e] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contribution */}
            {data.contribution && (
              <div className="mt-5 p-4 rounded-xl glass-crimson text-xs md:text-sm space-y-1">
                <div className="font-semibold text-zinc-950 dark:text-white flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-[#d91428] dark:text-[#ffd454]" strokeWidth={1.75} />
                  <span>Contribution</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">{data.contribution}</p>
              </div>
            )}

            {/* System Architecture */}
            {data.architectureImage && (
              <div className="mt-6 space-y-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  System Architecture
                </div>
                <div className="rounded-xl overflow-hidden border border-zinc-900/10 dark:border-white/10 bg-white p-2">
                  <img
                    src={data.architectureImage}
                    alt={`${data.name || data.title} System Architecture`}
                    className="w-full object-contain rounded-lg"
                  />
                </div>
                {data.architecture && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                    {Object.entries(data.architecture).map(([layer, desc]) => (
                      <div key={layer} className="p-3 rounded-xl glass-chip">
                        <span className="font-semibold uppercase text-[10px] tracking-wider text-[#d91428] dark:text-[#ffd454] block mb-0.5">{layer}</span>
                        <span className="text-zinc-700 dark:text-zinc-300 leading-snug">{desc}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tech Stack */}
            {(data.tech || data.tags) && (
              <div className="mt-6 space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Technologies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(data.tech || data.tags).map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg glass-chip font-medium text-xs text-zinc-700 dark:text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 pt-5 border-t border-zinc-900/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg glass-chip hover:border-zinc-400 dark:hover:border-white/25 text-zinc-700 dark:text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
              >
                Close
              </button>

              {hostedLink && (
                <a
                  href={hostedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#e6192e] hover:bg-[#ff1e1e] text-white text-xs font-semibold shadow-[0_6px_20px_-6px_rgba(230,25,46,0.55)] transition-colors"
                >
                  <span>{data.linkText || 'Visit Project'}</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              )}
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
