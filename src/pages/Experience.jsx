import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Briefcase, GraduationCap, Calendar,
  CheckCircle2, ShieldCheck, ExternalLink,
  MapPin, Building2, Clock, Award
} from 'lucide-react';
import {
  professionalExperience,
  academicExperience,
  educationData,
  certificationsData,
  profile
} from '../data/resume';
import {
  getFormattedPeriod,
  calculateDuration,
  isCurrentPosition,
  formatMonthYear
} from '../utils/dateUtils';
import { PageShell, Reveal, staggerContainer, staggerItem } from '../components/Motion';

const SHOW_ACADEMIC_EXPERIENCE = false;

function StackedCertCard({ cert, index, total, progress }) {
  const step = 1 / Math.max(total, 1);
  const start = index * step;
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      className="sticky pb-6"
      style={{ top: `${92 + index * 14}px` }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="p-5 sm:p-6 rounded-2xl border border-zinc-900/12 dark:border-white/[0.14] bg-white/95 dark:bg-[#160b0c]/95 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(17,11,12,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_22px_54px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-[#e6192e]/65 transition-colors"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            {cert.logo && (
              <div className="w-12 h-12 rounded-xl bg-white p-2 border border-zinc-900/10 dark:border-white/15 shrink-0 flex items-center justify-center overflow-hidden shadow-xs">
                <img
                  src={cert.logo}
                  alt={cert.issuer}
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">•</span>
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {cert.issuer}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold font-heading text-zinc-950 dark:text-white leading-snug">
                {cert.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
            <span className="font-medium text-xs text-zinc-700 dark:text-zinc-300 px-2.5 py-1 rounded-md glass-chip">
              {cert.year}
            </span>

            {cert.link && (
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#110b0c] dark:bg-[#e6192e] hover:bg-[#e6192e] dark:hover:bg-[#ff1e1e] text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <span>Verify</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const certStackRef = useRef(null);
  const { scrollYProgress: certScrollProgress } = useScroll({
    target: certStackRef,
    offset: ['start 25%', 'end 85%']
  });
  return (
    <PageShell className="space-y-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-16">
      {/* Top Editorial About Hero */}
      <Reveal>
        <section className="space-y-8">
          <div className="space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
              About Me
            </div>
            <h1 className="font-display text-4xl sm:text-6xl tracking-[2px] leading-[0.98] text-[#12090a] dark:text-white uppercase">
              BUILDING FULLSTACK SYSTEMS
              <br />
              <span className="text-[#d91428] dark:text-[#e6192e]">THAT SCALE EFFORTLESSLY.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] lg:grid-cols-[300px_1fr] gap-8 lg:gap-12 items-start">
            {/* Left: Portrait Card + Name/Title */}
            <div className="space-y-4">
              <div
                className="relative aspect-square w-full max-w-[300px] rounded-[20px] overflow-hidden border border-zinc-900/10 dark:border-white/10 shadow-[0_20px_50px_-18px_rgba(18,9,10,0.28)] dark:shadow-[0_20px_50px_-18px_rgba(0,0,0,0.85)]"
                style={{
                  background:
                    'radial-gradient(ellipse 78% 75% at 50% 40%, #9b0b18 0%, #45040a 58%, #130406 100%)'
                }}
              >
                <img
                  src="/assets/profile_photo_nobg.png"
                  alt={profile.name}
                  className="w-full h-full object-cover object-top pt-3"
                />

                {/* Bottom-Right Frosted Social Pills */}
                <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
                  <a
                    href={profile.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-8 h-8 rounded-full backdrop-blur-[10px] bg-black/55 hover:bg-[#e6192e] border border-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-full backdrop-blur-[10px] bg-black/55 hover:bg-[#e6192e] border border-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-8 h-8 rounded-full backdrop-blur-[10px] bg-black/55 hover:bg-[#e6192e] border border-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.11.79-.25.79-.56v-2c-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="space-y-1">
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-zinc-950 dark:text-[#fafafa]">
                  Ratnakumar A.
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-[#b8b8b8]">
                  Associate Cloud Engineer III | Fullstack Developer | React &amp; Spring Boot
                </p>
              </div>
            </div>

            {/* Right: Story Philosophy + Signature */}
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-[#c6c6c6]">
              <p>
                I started my journey building fullstack applications and backend services, exploring interfaces, component architecture, and clean problem-solving. Over the past 3+ years, I&apos;ve worked across healthcare platforms, fintech analytics, and cloud workflows—understanding how every layer connects and works together.
              </p>
              <p>
                With time, my focus shifted from just writing code to crafting clear, responsive user journeys. That&apos;s when I began seeing myself as a product-minded engineer—bridging frontend polish with resilient Java &amp; Spring Boot APIs.
              </p>
              <p>
                Today, I integrate AI workflows like Gemini AI contract parsing and 33-point MediaPipe computer vision into real-world React applications—focusing on how people actually interact, decide, and get work done faster.
              </p>
              <p>
                My goal is to keep growing by combining resilient backend architecture with fast, intuitive frontends—building software that feels reliable, scalable, and genuinely useful.
              </p>

              {/* Handwritten Crimson Signature */}
              <div className="pt-2">
                <img
                  src="/assets/ratnakumar_signature_red.png"
                  alt="Ratnakumar A signature"
                  className="h-9 sm:h-11 w-auto object-contain select-none"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Work & Education Divider Header */}
      <div className="pt-6 border-t border-zinc-900/10 dark:border-white/[0.08] space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
          Career &amp; Credentials
        </div>
        <h2 className="font-display text-3xl sm:text-5xl tracking-[2px] text-[#12090a] dark:text-white uppercase">
          {SHOW_ACADEMIC_EXPERIENCE ? (
            <>WORK &amp; ACADEMIC <span className="text-[#d91428] dark:text-[#e6192e]">EXPERIENCE</span></>
          ) : (
            <>WORK &amp; <span className="text-[#d91428] dark:text-[#e6192e]">EDUCATION</span></>
          )}
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#c6c6c6] max-w-2xl leading-relaxed">
          {SHOW_ACADEMIC_EXPERIENCE
            ? 'Engineering progression at NexTurn, education, verified technical credentials, and NSS academic leadership.'
            : 'Engineering progression at NexTurn, academic education, and verified technical credentials.'}
        </p>
      </div>

      {/* 1. Professional Work Experience */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Briefcase className="w-4 h-4 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
          <h2 className="text-xl font-bold font-heading text-zinc-950 dark:text-white">
            Professional Roles
          </h2>
        </div>

        <div className="space-y-6">
          {professionalExperience.map((company) => {
            const hasMultiplePositions = company.positions && company.positions.length > 1;

            if (!hasMultiplePositions) {
              const pos = company.positions[0];
              const isPosCurrent = isCurrentPosition(pos.endDate);
              const formattedPeriod = getFormattedPeriod(pos.startDate, pos.endDate);

              return (
                <Reveal key={company.id}>
                  <div className="p-6 md:p-7 rounded-2xl space-y-4 glass-surface">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {company.logo ? (
                          <div
                            className={`w-12 h-12 p-2 rounded-xl ${
                              company.logoBg || 'bg-white'
                            } border border-zinc-900/10 dark:border-white/15 shrink-0 flex items-center justify-center shadow-xs`}
                          >
                            <img
                              src={company.logo}
                              alt={company.company}
                              className="max-h-8 w-auto object-contain"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-xl glass-chip text-[#d91428] dark:text-[#ffd454] shrink-0 flex items-center justify-center">
                            <Building2 className="w-5 h-5" strokeWidth={1.75} />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg md:text-xl font-bold font-heading text-zinc-950 dark:text-white">
                              {pos.role}
                            </h3>
                            {isPosCurrent && (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider glass-crimson text-[#d91428] dark:text-[#ffd454]">
                                Present
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex-wrap">
                            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                              {company.company}
                            </span>
                            <span>·</span>
                            <span>{pos.employmentType}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3" strokeWidth={1.75} />
                              {pos.location || company.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-chip text-zinc-700 dark:text-zinc-300 font-medium text-xs shrink-0 self-start sm:self-auto">
                        <Calendar className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                        <span>{formattedPeriod}</span>
                      </div>
                    </div>

                    {pos.highlights && pos.highlights.length > 0 && (
                      <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-1">
                        {pos.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#d91428] dark:text-[#e6192e] shrink-0 mt-0.5" strokeWidth={1.75} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {pos.skills && pos.skills.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {pos.skills.map((s, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md glass-chip text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            }

            const isCompanyCurrent = isCurrentPosition(company.endDate);
            const totalDuration = calculateDuration(company.startDate, company.endDate);
            const periodRange = `${formatMonthYear(company.startDate)} – ${isCompanyCurrent ? 'Present' : formatMonthYear(company.endDate)}`;

            return (
              <Reveal key={company.id}>
                <div className="rounded-2xl glass-panel overflow-hidden">
                  {/* Company Header */}
                  <div className="p-6 border-b border-zinc-900/10 dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {company.logo ? (
                          <div
                            className={`w-12 h-12 p-2 rounded-xl ${
                              company.logoBg || 'bg-white'
                            } border border-zinc-900/10 dark:border-white/15 shrink-0 flex items-center justify-center shadow-xs`}
                          >
                            <img
                              src={company.logo}
                              alt={company.company}
                              className="max-h-8 w-auto object-contain"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-xl glass-chip text-[#d91428] dark:text-[#ffd454] shrink-0 flex items-center justify-center">
                            <Building2 className="w-5 h-5" strokeWidth={1.75} />
                          </div>
                        )}
                        <div>
                          <h3 className="text-xl font-bold font-heading text-zinc-950 dark:text-white">
                            {company.company}
                          </h3>
                          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                            <span>{company.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-chip text-zinc-700 dark:text-zinc-300 font-medium text-xs shrink-0">
                        <Clock className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                        <span>{periodRange} · <strong className="text-[#d91428] dark:text-[#ffd454]">{totalDuration}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Nested Positions */}
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="p-6 md:p-7 space-y-8 relative"
                  >
                    <div
                      className="absolute left-[31px] md:left-[35px] top-10 bottom-10 w-px bg-gradient-to-b from-[#e6192e] via-zinc-300 dark:via-white/15 to-transparent"
                      aria-hidden="true"
                    />

                    {company.positions.map((pos) => {
                      const isPosCurrent = isCurrentPosition(pos.endDate);
                      const formattedPeriod = getFormattedPeriod(pos.startDate, pos.endDate);

                      return (
                        <motion.div
                          key={pos.id}
                          variants={staggerItem}
                          className="relative flex items-start gap-4 md:gap-5 group"
                        >
                          <div className="relative shrink-0 mt-1.5">
                            <div
                              className={`w-4 h-4 rounded-full bg-white dark:bg-[#0a0404] border-2 flex items-center justify-center ${
                                isPosCurrent ? 'border-[#e6192e]' : 'border-zinc-300 dark:border-zinc-700 group-hover:border-[#e6192e]/60'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isPosCurrent ? 'bg-[#e6192e] shadow-[0_0_8px_#e6192e]' : 'bg-zinc-400 dark:bg-zinc-600'
                                }`}
                              />
                            </div>
                          </div>

                          <div className="flex-1 space-y-3 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="text-base md:text-lg font-bold font-heading text-zinc-950 dark:text-white">
                                    {pos.role}
                                  </h4>
                                  {isPosCurrent && (
                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider glass-crimson text-[#d91428] dark:text-[#ffd454]">
                                      Present
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 flex-wrap">
                                  <span>{pos.employmentType}</span>
                                  <span>·</span>
                                  <span>{pos.location}</span>
                                </div>
                              </div>

                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass-chip text-zinc-700 dark:text-zinc-300 font-medium text-xs shrink-0 self-start sm:self-auto">
                                <Calendar className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                                <span>{formattedPeriod}</span>
                              </div>
                            </div>

                            {pos.highlights && pos.highlights.length > 0 && (
                              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-1">
                                {pos.highlights.map((h, i) => (
                                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                                    <CheckCircle2 className="w-4 h-4 text-[#d91428] dark:text-[#e6192e] shrink-0 mt-0.5" strokeWidth={1.75} />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {pos.skills && pos.skills.length > 0 && (
                              <div className="pt-1 flex flex-wrap gap-1.5">
                                {pos.skills.map((s, i) => (
                                  <span
                                    key={i}
                                    className="px-2.5 py-1 rounded-md glass-chip text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                                  >
                                    {s}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 2. Education (Two Cards Parallel) */}
      <section className="space-y-5">
        <Reveal>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
            <h2 className="text-xl font-bold font-heading text-zinc-950 dark:text-white">
              Education
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {educationData.map((edu) => (
            <Reveal key={edu.id} className="h-full">
              <div className="h-full p-5 sm:p-6 rounded-2xl space-y-3 glass-surface flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0 pr-2">
                    {edu.logo && (
                      <div className="w-11 h-11 rounded-xl bg-white p-1 border border-zinc-900/10 dark:border-white/10 shrink-0 flex items-center justify-center overflow-hidden mt-0.5 shadow-xs">
                        <img
                          src={edu.logo}
                          alt={edu.institution}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      {edu.cgpa ? (
                        <span className="px-2.5 py-0.5 rounded-md bg-sky-500/10 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300 border border-sky-500/25 dark:border-sky-500/30 text-[11px] font-semibold">
                          CGPA: {edu.cgpa}
                        </span>
                      ) : edu.status ? (
                        <span className="px-2.5 py-0.5 rounded-md glass-crimson text-[#d91428] dark:text-[#ffd454] text-[11px] font-semibold">
                          {edu.status}
                        </span>
                      ) : null}
                      <h3 className="text-base font-bold font-heading text-zinc-950 dark:text-white mt-2 leading-snug">
                        {edu.degree}
                      </h3>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {edu.institution}
                      </div>
                    </div>
                  </div>

                  <span className="font-medium text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed pt-1">
                  {edu.details}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Certifications (Below Education with Card Stack Scroll) */}
      <section className="space-y-6">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
              <h2 className="text-xl font-bold font-heading text-zinc-950 dark:text-white">
                Certifications
              </h2>
            </div>
            <span className="text-[11px] font-heading font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Scroll to stack ({certificationsData.length})
            </span>
          </div>
        </Reveal>

        <div ref={certStackRef} className="relative space-y-6 pb-8">
          {certificationsData.map((cert, i) => (
            <StackedCertCard
              key={cert.title}
              cert={cert}
              index={i}
              total={certificationsData.length}
              progress={certScrollProgress}
            />
          ))}
        </div>
      </section>

      {/* 3. Academic Experience & Social Services (Hidden) */}
      {SHOW_ACADEMIC_EXPERIENCE && (
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Award className="w-4 h-4 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
          <h2 className="text-xl font-bold font-heading text-zinc-950 dark:text-white">
            Academic Experience &amp; Social Services
          </h2>
        </div>

        <div className="space-y-6">
          {academicExperience.map((org) => {
            const hasMultiplePositions = org.positions && org.positions.length > 1;

            if (!hasMultiplePositions) {
              const pos = org.positions[0];
              const formattedPeriod = getFormattedPeriod(pos.startDate, pos.endDate);

              return (
                <Reveal key={org.id}>
                  <div className="p-6 md:p-7 rounded-2xl space-y-4 glass-surface">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {org.logo ? (
                          <div className="w-12 h-12 p-1.5 rounded-xl bg-white border border-zinc-900/10 dark:border-white/10 shrink-0 flex items-center justify-center shadow-xs">
                            <img
                              src={org.logo}
                              alt={org.organization}
                              className="max-h-9 w-auto object-contain"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-xl glass-chip text-[#d91428] dark:text-[#ffd454] shrink-0 flex items-center justify-center">
                            <Award className="w-5 h-5" strokeWidth={1.75} />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg md:text-xl font-bold font-heading text-zinc-950 dark:text-white">
                              {pos.role}
                            </h3>
                            {org.badge && (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider glass-crimson text-[#d91428] dark:text-[#ffd454]">
                                {org.badge}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex-wrap">
                            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                              {org.organization}
                            </span>
                            <span>·</span>
                            <span>{pos.employmentType || pos.domain}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3" strokeWidth={1.75} />
                              {org.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-chip text-zinc-700 dark:text-zinc-300 font-medium text-xs shrink-0 self-start sm:self-auto">
                        <Calendar className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                        <span>{formattedPeriod}</span>
                      </div>
                    </div>

                    {pos.highlights && pos.highlights.length > 0 && (
                      <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-1">
                        {pos.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#d91428] dark:text-[#e6192e] shrink-0 mt-0.5" strokeWidth={1.75} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {pos.skills && pos.skills.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {pos.skills.map((s, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md glass-chip text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            }

            const totalDuration = calculateDuration(org.startDate, org.endDate);
            const periodRange = `${formatMonthYear(org.startDate)} – ${formatMonthYear(org.endDate)}`;

            return (
              <Reveal key={org.id}>
                <div className="rounded-2xl glass-panel overflow-hidden">
                  <div className="p-6 border-b border-zinc-900/10 dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {org.logo && (
                          <div className="w-12 h-12 p-1.5 rounded-xl bg-white border border-zinc-900/10 dark:border-white/10 shrink-0 flex items-center justify-center shadow-xs">
                            <img
                              src={org.logo}
                              alt={org.organization}
                              className="max-h-9 w-auto object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-xl font-bold font-heading text-zinc-950 dark:text-white">
                              {org.organization}
                            </h3>
                            {org.badge && (
                              <span className="px-2.5 py-0.5 rounded-md glass-crimson text-[#d91428] dark:text-[#ffd454] text-[11px] font-semibold">
                                {org.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[#b45309] dark:text-[#ffd454] font-medium mt-0.5">
                            {org.subheading}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                            <span>{org.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-chip text-zinc-700 dark:text-zinc-300 font-medium text-xs shrink-0">
                        <Clock className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                        <span>{periodRange} · <strong className="text-[#d91428] dark:text-[#ffd454]">{totalDuration}</strong></span>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="p-6 md:p-7 space-y-8 relative"
                  >
                    <div
                      className="absolute left-[31px] md:left-[35px] top-10 bottom-10 w-px bg-gradient-to-b from-[#e6192e] via-zinc-300 dark:via-white/15 to-transparent"
                      aria-hidden="true"
                    />

                    {org.positions.map((pos) => {
                      const formattedPeriod = getFormattedPeriod(pos.startDate, pos.endDate);

                      return (
                        <motion.div
                          key={pos.id}
                          variants={staggerItem}
                          className="relative flex items-start gap-4 md:gap-5 group"
                        >
                          <div className="relative shrink-0 mt-1.5">
                            <div className="w-4 h-4 rounded-full bg-white dark:bg-[#0a0404] border-2 border-zinc-300 dark:border-zinc-700 group-hover:border-[#e6192e]/60 flex items-center justify-center">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 group-hover:bg-[#e6192e]" />
                            </div>
                          </div>

                          <div className="flex-1 space-y-3 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div>
                                <h4 className="text-base md:text-lg font-bold font-heading text-zinc-950 dark:text-white">
                                  {pos.role}
                                </h4>
                                <div className="text-xs text-[#b45309] dark:text-[#ffd454] font-medium mt-0.5">
                                  {pos.employmentType || pos.domain}
                                </div>
                              </div>

                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass-chip text-zinc-700 dark:text-zinc-300 font-medium text-xs shrink-0 self-start sm:self-auto">
                                <Calendar className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e]" strokeWidth={1.75} />
                                <span>{formattedPeriod}</span>
                              </div>
                            </div>

                            {pos.highlights && pos.highlights.length > 0 && (
                              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-1">
                                {pos.highlights.map((h, i) => (
                                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                                    <CheckCircle2 className="w-4 h-4 text-[#d91428] dark:text-[#e6192e] shrink-0 mt-0.5" strokeWidth={1.75} />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {pos.skills && pos.skills.length > 0 && (
                              <div className="pt-1 flex flex-wrap gap-1.5">
                                {pos.skills.map((s, i) => (
                                  <span
                                    key={i}
                                    className="px-2.5 py-1 rounded-md glass-chip text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                                  >
                                    {s}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      )}
    </PageShell>
  );
}
