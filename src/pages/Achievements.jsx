import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy, ExternalLink, Calendar, Building2,
  BookOpen, FileText, GraduationCap, Users, Copy, Check, X, ArrowRight,
  Medal, Award, BadgeCheck
} from 'lucide-react';
import { achievementsData, publicationsData } from '../data/resume';
import useIsMobile from '../hooks/useIsMobile';
import { PageShell, Reveal, EASE_OUT } from '../components/Motion';

const CONTAIN_BLUR_IDS = new Set([
  'youth_action_hackathon', // #2
  'mobai_hackathon',        // #4
  'uyir_hackathon',         // #6
  'ots_award'               // #7
]);

export default function Achievements() {
  const isMobile = useIsMobile();
  const [activeCategory, setActiveCategory] = useState('all');
  const [previewImage, setPreviewImage] = useState(null);
  const [copiedPubLink, setCopiedPubLink] = useState(null);

  const categories = [
    { id: 'all', label: `All (${achievementsData.length})` },
    { id: 'hackathons', label: 'Hackathons' },
    { id: 'corporate', label: 'Corporate & Keynotes' },
    { id: 'academic', label: 'Academic & Civic' },
    { id: 'publications', label: `Publications (${publicationsData.length})` }
  ];

  const highlights = [
    { icon: Trophy, value: '1st Prize', label: 'UYIR State Hackathon', sub: 'Govt. of Tamil Nadu' },
    { icon: Medal, value: '2nd Runner Up', label: 'Youth Action 2026', sub: 'Trichy City Corporation' },
    { icon: Award, value: '2nd Place', label: 'NextHack MobAiThon', sub: 'NexTurn AI Innovation' },
    { icon: BadgeCheck, value: 'OTS Award', label: 'On The Spot Honor', sub: 'NexTurn Delivery' }
  ];

  const effectiveCategory = isMobile ? 'all' : activeCategory;

  const filteredAchievements = achievementsData.filter((item) => {
    if (effectiveCategory === 'all') return true;
    if (effectiveCategory === 'hackathons') {
      return item.id.includes('hackathon') || item.badge.toLowerCase().includes('runner') || item.badge.toLowerCase().includes('winner') || item.badge.toLowerCase().includes('place');
    }
    if (effectiveCategory === 'corporate') {
      return item.associatedWith === 'NexTurn' || item.id.includes('ots') || item.id.includes('speaker') || item.id.includes('vcet') || item.badge.toLowerCase().includes('keynote');
    }
    if (effectiveCategory === 'academic') {
      return item.id.includes('valedictorian') || item.id.includes('nss') || item.id.includes('sih') || item.id.includes('speaker');
    }
    if (effectiveCategory === 'publications') {
      return false;
    }
    return true;
  });

  return (
    <PageShell className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-16">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
          Recognition
        </div>
        <h1 className="font-display text-4xl sm:text-6xl tracking-[2px] text-[#12090a] dark:text-white uppercase">
          ACHIEVEMENTS &amp;{' '}
          <span className="text-[#d91428] dark:text-[#e6192e]">HONORS</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#c6c6c6] max-w-2xl leading-relaxed">
          State and national hackathon awards, NexTurn engineering honors, keynote talks, and published research.
        </p>
      </div>

      {/* Metric Row */}
      <Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((item) => {
            const HighlightIcon = item.icon;
            return (
              <div key={item.label} className="p-5 rounded-2xl glass-panel flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl glass-crimson text-[#d91428] dark:text-[#ffd454] flex items-center justify-center shrink-0 mt-0.5">
                  <HighlightIcon className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-2xl sm:text-3xl tracking-wide text-zinc-950 dark:text-white tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      {/* Underline Filter Tabs (Desktop only; mobile defaults to All) */}
      <div className="hidden md:flex items-center gap-2 overflow-x-auto border-b border-zinc-900/10 dark:border-white/[0.08]">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'text-zinc-950 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <span className="relative z-10">{cat.label}</span>
              {isActive && (
                <motion.span
                  layoutId="achievements-active-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#e6192e] shadow-[0_0_12px_rgba(230,25,46,0.55)] dark:shadow-[0_0_12px_rgba(230,25,46,0.75)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Achievements Showcase (Horizontal Editorial Split Cards) */}
      {filteredAchievements.length > 0 && (
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredAchievements.map((item) => {
            const useContainBlur = CONTAIN_BLUR_IDS.has(item.id);
            return (
            <motion.article
              layout
              key={item.id || item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={() => setPreviewImage(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewImage(item);
                }
              }}
              className="group relative rounded-2xl glass-surface p-4 sm:p-5 flex flex-col sm:flex-row gap-5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#e6192e]/60"
            >
              {/* Left Framed Photo Thumbnail */}
              <div className="relative w-full sm:w-44 md:w-48 h-48 sm:h-auto sm:min-h-[184px] shrink-0 rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900/10 dark:border-white/10">
                {item.image ? (
                  useContainBlur ? (
                    <>
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-45 pointer-events-none"
                        loading="lazy"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-black/45 pointer-events-none" />
                      <img
                        src={item.image}
                        alt={item.title}
                        className="relative z-10 w-full h-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </>
                  ) : (
                    <>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                    </>
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Trophy className="w-10 h-10 text-[#ffd454] opacity-85" strokeWidth={1.6} />
                  </div>
                )}
              </div>

              {/* Right Editorial Content */}
              <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {item.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#e6192e]/12 dark:bg-[#e6192e]/20 border border-[#e6192e]/30 text-[#d91428] dark:text-[#ffd454] text-[10.5px] font-heading font-bold uppercase tracking-wider">
                        {item.badge}
                      </span>
                    )}
                    {(item.date || item.year) && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-heading font-semibold text-zinc-500 dark:text-zinc-400 ml-auto">
                        <Calendar className="w-3 h-3 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                        {item.date || item.year}
                      </span>
                    )}
                  </div>

                  <h2 className="text-base sm:text-lg font-bold font-heading text-zinc-950 dark:text-white leading-snug group-hover:text-[#d91428] dark:group-hover:text-[#ffd454] transition-colors">
                    {item.title}
                  </h2>

                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 shrink-0 text-zinc-400" strokeWidth={1.75} />
                    <span className="truncate">{item.issuer || item.organization}</span>
                  </p>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/80 line-clamp-3 pt-0.5">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Action Strip */}
                <div className="pt-3 border-t border-zinc-900/[0.08] dark:border-white/[0.07] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5 min-w-0">
                    {item.links && item.links.length > 0 ? (
                      item.links.slice(0, 2).map((lnk, linkIdx) => (
                        <a
                          key={linkIdx}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-medium text-[11px] px-2.5 py-1 rounded-md glass-chip text-zinc-700 dark:text-zinc-300 hover:text-[#d91428] dark:hover:text-[#ffd454] transition-colors"
                        >
                          <span className="truncate max-w-[115px]">{lnk.label}</span>
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" strokeWidth={1.75} />
                        </a>
                      ))
                    ) : (
                      <span className="font-medium text-[11px] px-2.5 py-1 rounded-md glass-chip text-zinc-700 dark:text-zinc-300 truncate max-w-[180px]">
                        {item.organization || item.issuer}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-bold uppercase tracking-wider text-zinc-700 dark:text-white/80 group-hover:text-[#d91428] dark:group-hover:text-[#ffd454] transition-colors shrink-0">
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2.2} />
                  </span>
                </div>
              </div>
            </motion.article>
            );
          })}
        </motion.div>
      )}

      {/* Publications Section */}
      {(effectiveCategory === 'all' || effectiveCategory === 'publications' || effectiveCategory === 'academic') && (
        <Reveal>
          <section id="publications" className="pt-10 border-t border-zinc-900/10 dark:border-white/[0.08] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
                  Research
                </div>
                <h2 className="font-display text-3xl sm:text-4xl tracking-wider text-[#12090a] dark:text-white uppercase">
                  PEER-REVIEWED <span className="text-[#d91428] dark:text-[#e6192e]">PUBLICATIONS</span>
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                  Published work on conversational AI systems, recurrent neural networks, and low-latency query handling.
                </p>
              </div>

              <div className="text-xs font-medium text-zinc-700 dark:text-zinc-300 glass-chip px-3 py-1.5 rounded-lg self-start sm:self-auto">
                Publications: {publicationsData.length}
              </div>
            </div>

            <div className="space-y-6">
              {publicationsData.map((pub) => (
                <div
                  key={pub.id}
                  className="rounded-2xl glass-panel p-6 sm:p-8 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg glass-crimson text-[#d91428] dark:text-[#ffd454] text-xs font-medium inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
                        {pub.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg glass-chip text-zinc-700 dark:text-zinc-300 text-xs">
                        {pub.volume}
                      </span>
                      {pub.issn && (
                        <span className="px-2.5 py-1 rounded-lg font-medium text-[11px] text-zinc-500 dark:text-zinc-400 glass-chip">
                          {pub.issn}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <Calendar className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                      <span>{pub.date}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white">
                      {pub.title}
                    </h3>
                    <div className="text-sm text-zinc-700 dark:text-zinc-300 flex items-center gap-2 flex-wrap">
                      <Building2 className="w-4 h-4 text-[#d91428] dark:text-[#e6192e] shrink-0" strokeWidth={1.75} />
                      <span>{pub.journal}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl glass-chip text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <Users className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Authors</span>
                      </div>
                      <p className="font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">
                        {Array.isArray(pub.authors) ? pub.authors.join(', ') : pub.authors}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Advisor &amp; Department</span>
                      </div>
                      <p className="font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">
                        {pub.guide} · {pub.department}, {pub.institution}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Abstract
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {pub.description}
                    </p>
                  </div>

                  {pub.metrics && pub.metrics.length > 0 && (
                    <div className="grid grid-cols-3 border-y border-zinc-900/10 dark:border-white/[0.08] divide-x divide-zinc-900/10 dark:divide-white/[0.08]">
                      {pub.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="p-3.5 text-center">
                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                            {metric.label}
                          </div>
                          <div className="text-sm sm:text-base font-bold font-heading text-[#d91428] dark:text-[#ffd454] mt-0.5 tabular-nums">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {pub.tags && (
                    <div className="flex flex-wrap gap-1.5">
                      {pub.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md glass-chip text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 border-t border-zinc-900/10 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#e6192e] hover:bg-[#ff1e1e] text-white text-xs font-medium shadow-[0_6px_20px_-6px_rgba(230,25,46,0.5)] transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Read Publication</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>

                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(pub.link);
                          setCopiedPubLink(pub.id);
                          setTimeout(() => setCopiedPubLink(null), 2000);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg glass-chip hover:border-[#e6192e]/60 text-zinc-700 dark:text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                        title="Copy Publication URL"
                      >
                        {copiedPubLink === pub.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#d91428] dark:text-[#ffd454]" strokeWidth={1.75} />
                            <span className="text-[#d91428] dark:text-[#ffd454]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                            <span>Copy Link</span>
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-[#d91428] dark:hover:text-[#ffd454] font-medium transition-colors inline-flex items-center gap-1"
                    >
                      <span>ijarsct.co.in/May3i8.html</span>
                      <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {/* Full Image Preview Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setPreviewImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="relative w-full max-w-3xl max-h-[90vh] glass-panel rounded-2xl overflow-hidden shadow-2xl flex flex-col text-zinc-900 dark:text-zinc-100"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setPreviewImage(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-lg glass-chip bg-white/85 dark:bg-black/75 hover:bg-[#e6192e] hover:border-[#e6192e] text-zinc-700 dark:text-zinc-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>

              <div className="modal-scroll overflow-y-auto flex-1 p-6 md:p-8 space-y-5">
                {previewImage.image && (
                  <div className="relative w-full max-h-[360px] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900/10 dark:border-white/[0.08] flex items-center justify-center">
                    <img
                      src={previewImage.image}
                      alt={previewImage.title}
                      className="w-full max-h-[360px] object-contain"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#d91428] dark:text-[#ffd454]">
                    <span>{previewImage.badge}</span>
                    <span className="text-zinc-400">·</span>
                    <span className="text-zinc-500 dark:text-zinc-400">{previewImage.issuer || previewImage.organization}</span>
                    <span className="text-zinc-400">·</span>
                    <span className="text-zinc-500 dark:text-zinc-400">{previewImage.date || previewImage.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-zinc-950 dark:text-white">
                    {previewImage.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {previewImage.description}
                </p>

                {previewImage.links && previewImage.links.length > 0 && (
                  <div className="pt-4 border-t border-zinc-900/10 dark:border-white/[0.08] flex flex-wrap gap-2">
                    {previewImage.links.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e6192e] hover:bg-[#ff1e1e] text-white text-xs font-semibold transition-colors"
                      >
                        <span>{lnk.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
