import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { EASE_OUT } from './Motion';

function TiltWorkCard({ project, index, scrollProgress, onSelect }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 22
  });
  const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 22
  });

  // Staggered vertical scroll-settled elevation: cards 2 & 3 start lower and glide cleanly into alignment
  const startOffset = index === 0 ? 0 : index === 1 ? 72 : 120;
  const scrollY = useTransform(scrollProgress, [0, 0.75], [startOffset, 0]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const subtitle =
    project.id === 'care_space'
      ? 'Healthcare Pose-Tracking App'
      : project.id === 'reclaimz'
      ? 'FinTech Revenue Cycle & Claims'
      : 'Automated SOW & Finance PWA';

  return (
    <motion.div
      style={{ y: scrollY, perspective: 1000 }}
      className="sw-card-entry"
    >
      <motion.article
        tabIndex={0}
        role="button"
        aria-label={`${project.displayTitle} - ${subtitle}`}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d'
        }}
        whileTap={{ scale: 0.985 }}
        className="sw-card group relative h-[390px] sm:h-[430px] rounded-[20px] overflow-hidden cursor-pointer border border-zinc-900/12 dark:border-white/[0.12] hover:border-[#e6192e]/75 bg-[#120b0c] shadow-[0_24px_54px_-18px_rgba(17,11,12,0.28)] dark:shadow-[0_26px_60px_-16px_rgba(0,0,0,0.8)] hover:shadow-[0_24px_56px_-10px_rgba(230,25,46,0.32)] transition-colors duration-300"
      >
        {/* Image Wrap (Laptop Mockup for NexTBiller app preview, logo stage for Care Space / Reclaimz) */}
        <div
          className={`sw-card-img-wrap relative w-full h-full flex items-center justify-center ${
            project.bannerBg || 'bg-gradient-to-br from-[#1b0c0e] via-[#100607] to-[#080404]'
          }`}
        >
          {project.id === 'nextbiller' ? (
            <div className="w-full px-5 pb-20 pt-10 flex flex-col items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              {/* Laptop Lid & 16:10 Screen */}
              <div className="relative w-full max-w-[265px] rounded-t-[10px] bg-gradient-to-b from-zinc-800 to-zinc-950 p-[5px] pt-[8px] border border-white/20 shadow-[0_18px_38px_rgba(0,0,0,0.75)]">
                <div className="w-1 h-1 rounded-full bg-zinc-500/80 mx-auto mb-[4px]" />
                <div className="w-full aspect-[16/10] rounded-[3px] overflow-hidden bg-zinc-950 border border-white/5">
                  <img
                    src={project.image}
                    alt={`${project.displayTitle} laptop preview`}
                    loading="lazy"
                    className="sw-card-img w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              {/* Laptop Metallic Base & Thumb Notch */}
              <div className="relative w-[285px] max-w-[94%] h-[9px] rounded-b-[8px] bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-[0_8px_18px_rgba(0,0,0,0.65)] flex items-start justify-center">
                <div className="w-10 h-[3px] rounded-b-sm bg-zinc-700/75" />
              </div>
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.displayTitle}
              loading="lazy"
              className="sw-card-img w-full h-full object-contain p-8 pb-24 transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}

          {/* Ambient Crimson Spotlight */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-95 transition-opacity duration-500"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 28%, rgba(230,25,46,0.16), transparent 62%), linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.4) 55%, rgba(6,3,4,0.96) 100%)'
            }}
          />
        </div>

        {/* Top Badges */}
        <div className="absolute top-4 right-4 z-10 flex flex-wrap justify-end gap-1.5">
          {project.badges?.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="backdrop-blur-md bg-black/45 border border-white/20 rounded-full px-2.5 py-0.5 font-heading font-semibold text-[10px] tracking-[0.04em] uppercase text-white/90"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Floating 3D Card Info */}
        <div
          className="sw-card-info absolute inset-x-0 bottom-0 p-6 z-20 flex flex-col gap-3"
          style={{ transform: 'translateZ(24px)' }}
        >
          <div className="sw-card-text space-y-1">
            <h3 className="sw-card-title font-heading font-bold text-xl tracking-[0.02em] text-white group-hover:text-[#ffd454] transition-colors">
              {project.displayTitle}
            </h3>
            <p className="sw-card-sub font-heading text-xs sm:text-[13px] text-white/75">
              {subtitle}
            </p>
          </div>

          <span className="sw-explore inline-flex items-center gap-1.5 font-heading font-bold text-[10.5px] tracking-[1.6px] uppercase text-[#ffd454] group-hover:text-white transition-all duration-300 group-hover:translate-x-1">
            <span>EXPLORE PROJECT</span>
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </motion.article>
    </motion.div>
  );
}

const SHOW_ECOSYSTEM_MARQUEE = false;

export default function SelectedWorkSection({ projects, onSelectProject }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 45%']
  });

  const partnerLogos = [
    { src: '/assets/logos/nexturn_logo.png', alt: 'NexTurn' },
    { src: '/assets/reclaimz_logo.png', alt: 'Reclaimz' },
    { src: '/assets/logos/digital_falcons_logo.png', alt: 'Digital Falcons' },
    { src: '/assets/logos/accenture.svg', alt: 'Accenture' },
    { src: '/assets/logos/hackerrank.png', alt: 'HackerRank' },
    { src: '/assets/logos/edx.svg', alt: 'edX' },
    { src: '/assets/logos/amigoscode.png', alt: 'Amigoscode' },
    { src: '/assets/logos/udemy.svg', alt: 'Udemy' }
  ];

  return (
    <div
      id="section-work"
      ref={sectionRef}
      className={`about-projects-wrap max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-24 ${
        SHOW_ECOSYSTEM_MARQUEE ? 'space-y-16 lg:space-y-24' : ''
      }`}
    >
      {/* 3D Staggered Selected Work Showcase */}
      <section id="projects" className="sw-section">
        <div className="sw-inner">
          <div className="sw-track grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 items-start">
            {/* Left Intro Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="sw-left-item sm:col-span-2 lg:col-span-3 flex flex-col justify-between space-y-6 lg:pt-4"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-heading font-bold uppercase tracking-[2px] text-[#b45309] dark:text-[#ffd454]">
                  Featured Projects
                </span>
                <h2 className="sw-heading font-display text-[42px] sm:text-[50px] xl:text-[56px] leading-[0.95] tracking-[1.5px] uppercase text-[#110b0c] dark:text-white">
                  Shipped Products
                  <br />
                  <span className="text-[#d91428] dark:text-[#e6192e]">&amp; Flagship Apps</span>
                </h2>
                <p className="font-heading text-xs sm:text-[13px] leading-[20px] text-zinc-600 dark:text-white/65 max-w-[270px]">
                  End-to-end React, TypeScript, Spring Boot, and AI-powered applications engineered and deployed for healthcare, fintech, and enterprise operations.
                </p>
              </div>

              <div>
                <Link
                  to="/projects"
                  className="sw-view-all shimmer-btn h-[40px] px-5 text-white font-heading font-bold text-[10.5px] tracking-[1.5px] uppercase inline-flex items-center gap-2"
                >
                  <span>VIEW ALL PROJECTS</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.div>

            {/* 3 Staggered 3D Project Cards */}
            <div className="sm:col-span-2 lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-7 pb-4 lg:pb-24">
              {projects.map((proj, idx) => (
                <TiltWorkCard
                  key={proj.id}
                  project={proj}
                  index={idx}
                  scrollProgress={scrollYProgress}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client & Ecosystem Logo Marquee Strip (Hidden) */}
      {SHOW_ECOSYSTEM_MARQUEE && (
      <section className="wc-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="wc-inner rounded-[24px] px-6 sm:px-10 lg:px-14 py-9 sm:py-11 bg-[#f0eeeb] dark:bg-[#140a0b] border border-zinc-900/10 dark:border-white/[0.1] shadow-[0_20px_50px_-24px_rgba(17,11,12,0.12)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] space-y-7 overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="wc-text font-heading font-medium text-base sm:text-lg lg:text-xl text-[#1a1a1a] dark:text-white/90 max-w-2xl leading-snug">
              A collection of enterprise platforms, cloud microservices, and digital experiences shaped through full-stack engineering.
            </p>
            <Link
              to="/design"
              className="shimmer-btn h-[38px] px-5 text-white font-heading font-bold text-[10.5px] tracking-[1.4px] uppercase shrink-0 self-start md:self-auto"
            >
              <span>UI/UX CASE STUDIES</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="wc-clients space-y-4">
            <p className="wc-label text-[11px] font-heading font-bold uppercase tracking-[2px] text-[#1a1a1a]/55 dark:text-[#ffd454]">
              Engineered &amp; Certified Across
            </p>

            <div className="wc-track-wrap relative overflow-hidden py-2">
              <div className="wc-track items-center">
                {[0, 1, 2].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    aria-hidden={dupIdx > 0}
                    className="wc-row flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16 shrink-0"
                  >
                    {partnerLogos.map((logo) => (
                      <img
                        key={`${dupIdx}-${logo.alt}`}
                        src={logo.src}
                        alt={logo.alt}
                        className="wc-logo"
                        loading="lazy"
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Left & Right Smooth Fade Masks matching Light (#f0eeeb) and Dark (#140a0b) */}
              <div
                aria-hidden="true"
                className="wc-fade wc-fade--left pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#f0eeeb] dark:from-[#140a0b] to-transparent"
              />
              <div
                aria-hidden="true"
                className="wc-fade wc-fade--right pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#f0eeeb] dark:from-[#140a0b] to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </section>
      )}
    </div>
  );
}
