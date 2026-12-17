import React from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Wrench,
  Layers
} from 'lucide-react';
import { getProjectById, getAllProjects } from '../data/projectCaseStudies';
import { motifs } from '../components/Motifs';
import { EASE_OUT, Reveal } from '../components/Motion';

export default function ProjectCaseStudy() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const project = getProjectById(id);
  const allProjects = getAllProjects();
  const currentIdx = allProjects.findIndex((p) => p.id === id);
  const nextProject =
    currentIdx >= 0 && allProjects.length > 1
      ? allProjects[(currentIdx + 1) % allProjects.length]
      : null;

  const fromHome = location.state?.from === 'home';
  const backLabel = fromHome ? 'Back to Portfolio' : 'Back to Projects';
  const handleBack = () => {
    if (fromHome) {
      navigate('/');
    } else {
      navigate('/projects');
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center space-y-5">
        <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-zinc-950 dark:text-white">
          Project Not Found
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
          The requested project case study could not be found.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e6192e] text-white text-xs font-heading font-bold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const MotifComponent = project.motif ? motifs[project.motif] : null;
  const rawExternal = project.href || project.link;
  const hostedLink = rawExternal && !/github\.com/i.test(rawExternal) ? rawExternal : null;

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="min-h-screen pb-14"
    >
      {/* Fixed Minimal Case-Study Top Bar: Left = Back button, Right = Project Name */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-[#0a0404]/85 border-b border-zinc-900/10 dark:border-white/[0.08] transition-colors">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/[0.05] dark:bg-white/[0.07] hover:bg-[#e6192e] hover:text-white border border-zinc-900/12 dark:border-white/15 hover:border-[#e6192e] text-zinc-900 dark:text-white font-heading font-semibold text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>{backLabel}</span>
          </button>

          <div className="flex items-center gap-3 min-w-0">
            <span className="w-[3px] h-4 sm:h-5 rounded-full bg-[#e6192e] shrink-0" aria-hidden="true" />
            <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.08em] text-zinc-950 dark:text-white truncate">
              {project.displayName}
            </span>
          </div>
        </div>
      </header>

      {/* Case Study Hero */}
      <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 overflow-hidden">
        {/* Ambient Studio Backdrop */}
        <div
          aria-hidden="true"
          className="hidden dark:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 60% at 50% 20%, rgba(138, 12, 12, 0.34) 0%, rgba(10, 4, 4, 0) 75%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 15%, rgba(217, 20, 40, 0.08) 0%, rgba(247, 246, 245, 0) 75%)'
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                {project.category && (
                  <span className="px-3 py-1 rounded-full glass-crimson text-[#d91428] dark:text-[#ffd454] text-[11px] font-heading font-bold uppercase tracking-[1.2px]">
                    {project.category}
                  </span>
                )}
                {project.badge && (
                  <span className="px-3 py-1 rounded-full bg-[#e6192e] text-white text-[11px] font-heading font-bold uppercase tracking-[1px] shadow-sm">
                    {project.badge}
                  </span>
                )}
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] leading-[0.98] tracking-[1.5px] uppercase text-[#12090a] dark:text-white">
                {project.displayName}
              </h1>

              {(project.tagline || project.subtitle) && (
                <p className="font-heading font-semibold text-base sm:text-lg text-[#b45309] dark:text-[#ffd454]">
                  {project.tagline || project.subtitle}
                </p>
              )}

              <p className="font-heading text-sm sm:text-[17px] leading-[1.7] text-zinc-700 dark:text-[#d0d0d0] max-w-2xl">
                {project.description}
              </p>

              {/* Tag Pills */}
              {project.tech.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tech.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full glass-chip text-xs font-heading font-semibold text-zinc-800 dark:text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {hostedLink && (
                <div className="pt-2">
                  <a
                    href={hostedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn h-[46px] px-7 text-white font-heading font-bold text-xs tracking-[1.8px] uppercase"
                  >
                    <span>{project.linkText || 'Visit Live Project'}</span>
                    <ExternalLink className="w-4 h-4" strokeWidth={2} />
                  </a>
                </div>
              )}
            </div>

            {/* Hero Right: Screen Mockup */}
            <div className="lg:col-span-5">
              <div
                className={`relative rounded-[20px] overflow-hidden border border-zinc-900/12 dark:border-white/15 shadow-[0_24px_60px_-18px_rgba(17,11,12,0.3)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.75)] ${
                  project.image ? project.bannerBg || 'bg-zinc-950' : 'bg-rose-50/80 dark:bg-[#120809]'
                }`}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.displayName}
                    className="w-full max-h-[380px] object-contain mx-auto p-3 sm:p-4"
                  />
                ) : MotifComponent ? (
                  <div className="h-[280px] flex items-center justify-center relative">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,25,46,0.18),transparent_70%)]"
                    />
                    <MotifComponent className="relative w-36 h-36" />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Case-Study Body Card */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-10">
        <Reveal>
          <section className="glass-panel rounded-[24px] p-6 sm:p-10 lg:p-14 space-y-12">
            {/* 1. Overview */}
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-[42px] leading-none tracking-[1.5px] uppercase text-[#d91428] dark:text-[#ff1e1e]">
                Overview
              </h2>
              <p className="font-heading text-sm sm:text-[17px] leading-[1.75] text-zinc-700 dark:text-[#c6c6c6]">
                {project.overview}
              </p>
            </div>

            {/* 2. Problem Definition */}
            {project.problem && (
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-[42px] leading-none tracking-[1.5px] uppercase text-[#d91428] dark:text-[#ff1e1e] flex items-center gap-2.5">
                  <AlertCircle className="w-6 h-6 shrink-0" strokeWidth={2} />
                  <span>Problem Definition</span>
                </h2>
                <p className="font-heading text-sm sm:text-[17px] leading-[1.75] text-zinc-700 dark:text-[#c6c6c6]">
                  {project.problem}
                </p>
              </div>
            )}

            {/* 3. Engineering Goals */}
            {project.goals && project.goals.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-display text-3xl sm:text-[42px] leading-none tracking-[1.5px] uppercase text-[#d91428] dark:text-[#ff1e1e]">
                  Goals &amp; Objectives
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {project.goals.map((g) => (
                    <div
                      key={g.title}
                      className="rounded-2xl p-5 bg-zinc-900/[0.03] dark:bg-white/[0.04] border border-zinc-900/10 dark:border-white/[0.08] space-y-2"
                    >
                      <h3 className="font-heading font-bold text-base text-zinc-950 dark:text-white">
                        {g.title}
                      </h3>
                      <p className="font-heading text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-[#b8b8b8]">
                        {g.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Key Features & Outcomes */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-[42px] leading-none tracking-[1.5px] uppercase text-[#d91428] dark:text-[#ff1e1e]">
                  Key Features &amp; Execution
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-heading text-sm sm:text-[16px] leading-[1.65] text-zinc-700 dark:text-[#c6c6c6]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#d91428] dark:text-[#ff1e1e] shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 5. Engineering Contribution */}
            {project.contribution && (
              <div className="rounded-2xl p-6 sm:p-7 glass-crimson space-y-2">
                <div className="flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-wider text-zinc-950 dark:text-white">
                  <Wrench className="w-4 h-4 text-[#d91428] dark:text-[#ffd454]" strokeWidth={2} />
                  <span>My Role &amp; Contribution</span>
                </div>
                <p className="font-heading text-sm sm:text-[16px] leading-[1.7] text-zinc-800 dark:text-zinc-200">
                  {project.contribution}
                </p>
              </div>
            )}

            {/* 6. System Architecture (if applicable) */}
            {project.architecture && (
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-[42px] leading-none tracking-[1.5px] uppercase text-[#d91428] dark:text-[#ff1e1e] flex items-center gap-2.5">
                  <Layers className="w-6 h-6 shrink-0" strokeWidth={2} />
                  <span>System Architecture</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(project.architecture).map(([layer, desc]) => (
                    <div
                      key={layer}
                      className="p-4 rounded-xl bg-zinc-900/[0.03] dark:bg-white/[0.04] border border-zinc-900/10 dark:border-white/[0.08]"
                    >
                      <span className="font-heading font-bold uppercase text-[11px] tracking-wider text-[#d91428] dark:text-[#ffd454] block mb-1">
                        {layer}
                      </span>
                      <span className="font-heading text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. Technologies & Stack */}
            {project.tech.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-[42px] leading-none tracking-[1.5px] uppercase text-[#d91428] dark:text-[#ff1e1e]">
                  Technologies &amp; Tools
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-4 py-2 rounded-xl bg-zinc-900/[0.04] dark:bg-white/[0.06] border border-zinc-900/10 dark:border-white/[0.12] font-heading font-semibold text-xs sm:text-sm text-zinc-800 dark:text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 8. Screen Previews Gallery */}
            {project.screens && project.screens.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-display text-3xl sm:text-[42px] leading-none tracking-[1.5px] uppercase text-[#d91428] dark:text-[#ff1e1e]">
                  Project Screens &amp; Visuals
                </h2>
                <div
                  className={`grid grid-cols-1 ${
                    project.screens.length > 1 ? 'lg:grid-cols-2' : ''
                  } gap-6`}
                >
                  {project.screens.map((scr, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl overflow-hidden bg-zinc-900/[0.03] dark:bg-white/[0.04] border border-zinc-900/10 dark:border-white/[0.1] flex flex-col"
                    >
                      {scr.image && (
                        <div
                          className={`w-full overflow-hidden border-b border-zinc-900/10 dark:border-white/[0.08] ${
                            scr.isLightDiagram ? 'bg-white p-3' : 'bg-zinc-950/90 p-3'
                          }`}
                        >
                          <img
                            src={scr.image}
                            alt={scr.title}
                            className="w-full max-h-[420px] object-contain mx-auto rounded-lg"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="p-5 space-y-1.5">
                        <h3 className="font-heading font-bold text-base sm:text-lg text-zinc-950 dark:text-white">
                          {scr.title}
                        </h3>
                        <p className="font-heading text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-[#b8b8b8]">
                          {scr.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </Reveal>

        {/* Thank You Closing Banner (Reference Style) */}
        <Reveal delay={0.08}>
          <footer
            className="rounded-[24px] p-10 sm:p-14 text-center border border-zinc-900/10 dark:border-white/15 space-y-5"
            style={{
              background:
                'linear-gradient(135deg, rgba(138, 12, 12, 0.3) 0%, rgba(18, 10, 10, 0.9) 100%)'
            }}
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[2px] text-[#ffd454]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Case Study Complete</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl tracking-[2px] uppercase text-white">
              Thank You For Viewing
            </h2>

            <p className="font-heading text-sm sm:text-base text-[#ffd454]">
              Engineered by Ratnakumar A
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{backLabel}</span>
              </button>

              {nextProject && (
                <Link
                  to={`/projects/${nextProject.id}`}
                  state={location.state}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e6192e] hover:bg-[#ff1e1e] text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors shadow-lg"
                >
                  <span>Next: {nextProject.name || nextProject.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </footer>
        </Reveal>
      </div>
    </motion.article>
  );
}
