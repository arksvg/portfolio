import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy, ExternalLink, Calendar, Building2,
  BookOpen, FileText, GraduationCap, Users, Copy, Check, X, Eye,
  Medal, Award, BadgeCheck
} from 'lucide-react';
import { achievementsData, publicationsData } from '../data/resume';
import { PageShell, Reveal, EASE_OUT } from '../components/Motion';

export default function Achievements() {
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

  const filteredAchievements = achievementsData.filter((item) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'hackathons') {
      return item.id.includes('hackathon') || item.badge.toLowerCase().includes('runner') || item.badge.toLowerCase().includes('winner') || item.badge.toLowerCase().includes('place');
    }
    if (activeCategory === 'corporate') {
      return item.associatedWith === 'NexTurn' || item.id.includes('ots') || item.id.includes('speaker') || item.id.includes('vcet') || item.badge.toLowerCase().includes('keynote');
    }
    if (activeCategory === 'academic') {
      return item.id.includes('valedictorian') || item.id.includes('nss') || item.id.includes('sih') || item.id.includes('speaker');
    }
    if (activeCategory === 'publications') {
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
              <div key={item.label} className="p-5 rounded-2xl glass-surface flex items-start gap-3.5">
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

      {/* Underline Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-zinc-900/10 dark:border-white/[0.08]">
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

      {/* Achievements Grid */}
      {filteredAchievements.length > 0 && (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAchievements.map((item) => (
            <motion.div
              layout
              key={item.id || item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="p-6 rounded-2xl flex flex-col justify-between space-y-5 glass-surface group"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg glass-crimson text-[#d91428] dark:text-[#ffd454] text-xs font-medium inline-flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {item.badge}
                  </span>

                  <span className="font-medium text-xs text-zinc-500 dark:text-zinc-400">
                    {item.date || item.year}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold font-heading text-zinc-950 dark:text-white leading-snug">
                    {item.title}
                  </h2>
                  <div className="text-xs text-zinc-500 dark:text-[#a7a7a7] group-hover:text-[#d91428] dark:group-hover:text-[#ffd454] transition-colors mt-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>{item.issuer || item.organization}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>

                {item.image && (
                  <div
                    onClick={() => setPreviewImage(item)}
                    className="relative w-full h-52 rounded-xl overflow-hidden bg-zinc-900/95 dark:bg-black/75 border border-zinc-900/10 dark:border-white/[0.08] mt-2 cursor-pointer group/img flex items-center justify-center"
                    title="View full image"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain p-2 transition-opacity group-hover/img:opacity-90"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/45 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover/img:opacity-100 transition-opacity px-3 py-1.5 rounded-lg bg-black/90 text-white text-xs font-medium inline-flex items-center gap-1.5 border border-[#e6192e]/60">
                        <Eye className="w-3.5 h-3.5 text-[#ffd454]" strokeWidth={1.75} />
                        <span>View Document</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {item.links && item.links.length > 0 && (
                <div className="pt-3 border-t border-zinc-900/10 dark:border-white/[0.07] flex flex-wrap gap-2">
                  {item.links.map((lnk, idx) => (
                    <a
                      key={idx}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-chip hover:border-[#e6192e]/70 text-zinc-700 dark:text-zinc-200 hover:text-[#d91428] dark:hover:text-[#ffd454] text-xs font-medium transition-colors"
                    >
                      <span>{lnk.label}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Publications Section */}
      {(activeCategory === 'all' || activeCategory === 'publications' || activeCategory === 'academic') && (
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
                  className="rounded-2xl glass-surface p-6 sm:p-8 space-y-5"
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
              className="relative max-w-4xl max-h-[90vh] glass-panel rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900/10 dark:border-white/[0.08]">
                <div className="min-w-0 pr-4">
                  <h3 className="font-heading font-semibold text-sm text-zinc-950 dark:text-white truncate">
                    {previewImage.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    {previewImage.issuer || previewImage.organization}
                  </p>
                </div>
                <button
                  onClick={() => setPreviewImage(null)}
                  className="p-1.5 rounded-lg glass-chip text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
              <div className="flex-1 overflow-auto p-3 flex items-center justify-center max-h-[75vh] bg-zinc-900/95 dark:bg-black/80">
                <img
                  src={previewImage.image}
                  alt={previewImage.title}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
