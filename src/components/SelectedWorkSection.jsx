import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { EASE_OUT } from './Motion';

function TiltWorkCard({ project, index, onSelect }) {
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

  const subtitleMap = {
    care_space: 'Healthcare Pose-Tracking App',
    reclaimz: 'FinTech Revenue Cycle & Claims',
    nextbiller: 'Automated SOW & Finance PWA',
    nexus_2027: 'Sports Day & Gala Event Portal'
  };
  const subtitle = subtitleMap[project.id] || project.tagline || 'Featured Project';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.24), ease: EASE_OUT }}
      style={{ perspective: 1000 }}
      className="sw-card-entry w-full lg:w-[320px] xl:w-[345px] shrink-0"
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
        {/* Image Wrap */}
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
          ) : project.id === 'nexus_2027' ? (
            <img
              src={project.image}
              alt={`${project.displayTitle} desktop & mobile preview`}
              loading="lazy"
              className="sw-card-img w-full h-full object-contain px-4 pt-12 pb-24 transition-transform duration-700 ease-out group-hover:scale-105"
            />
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
        <div className="absolute top-4 right-4 z-10 flex flex-wrap justify-end gap-1.5 max-w-[85%]">
          {project.badges?.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="backdrop-blur-md bg-black/55 border border-white/20 rounded-full px-2.5 py-0.5 font-heading font-semibold text-[10px] tracking-[0.04em] uppercase text-white/95"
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
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [maxShift, setMaxShift] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  // Measure horizontal scroll runway so cards glide cleanly one-by-one into view
  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const isDesktop = window.innerWidth >= 1024;
      if (!isDesktop) {
        setMaxShift(0);
        return;
      }
      const overflow = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth);
      setMaxShift(overflow);
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && viewportRef.current) ro.observe(viewportRef.current);
    if (ro && trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [projects.length]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (projects.length <= 1) return;
      const idx = Math.min(
        projects.length - 1,
        Math.max(0, Math.round(latest * (projects.length - 1)))
      );
      setActiveIndex(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress, projects.length]);

  const rawX = useTransform(scrollYProgress, [0.05, 0.92], [0, -maxShift]);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 28, mass: 0.4 });
  const progressBarScale = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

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
      className={`about-projects-wrap max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 ${
        SHOW_ECOSYSTEM_MARQUEE ? 'space-y-16 lg:space-y-24' : ''
      }`}
    >
      {/* Scroll-Driven Horizontal Featured Projects Showcase */}
      <section
        id="projects"
        ref={sectionRef}
        className="sw-section relative lg:min-h-[210vh]"
      >
        <div className="sw-inner lg:sticky lg:top-24 lg:py-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
            {/* Left Fixed Intro + Scroll Progress Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="sw-left-item lg:w-[295px] xl:w-[320px] shrink-0 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-heading font-bold uppercase tracking-[2px] text-[#b45309] dark:text-[#ffd454]">
                  Featured Projects
                </span>
                <h2 className="sw-heading font-display text-[42px] sm:text-[50px] xl:text-[54px] leading-[0.95] tracking-[1.5px] uppercase text-[#110b0c] dark:text-white">
                  Shipped Products
                  <br />
                  <span className="text-[#d91428] dark:text-[#e6192e]">&amp; Flagship Apps</span>
                </h2>
                <p className="font-heading text-xs sm:text-[13px] leading-[20px] text-zinc-600 dark:text-white/65 max-w-[285px]">
                  End-to-end React, TypeScript, Spring Boot, Ant Design, and AI-powered applications built across healthcare, fintech, events, and enterprise operations.
                </p>
              </div>

              {/* Scroll Step Indicator (Desktop) */}
              <div className="hidden lg:block space-y-2 max-w-[260px]">
                <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-zinc-500 dark:text-white/55">
                  <span>
                    <span className="text-[#d91428] dark:text-[#ffd454]">
                      0{activeIndex + 1}
                    </span>{' '}
                    / 0{projects.length}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest opacity-80">
                    Scroll to explore
                  </span>
                </div>
                <div className="h-[2px] w-full rounded-full bg-zinc-900/12 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    style={{ scaleX: progressBarScale, transformOrigin: '0% 50%' }}
                    className="h-full w-full bg-gradient-to-r from-[#e6192e] to-[#ffd454]"
                  />
                </div>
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

            {/* Right Viewport: Horizontal Scroll Track on Desktop, One-by-One Stagger Grid on Mobile/Tablet */}
            <div ref={viewportRef} className="flex-1 min-w-0 lg:overflow-x-clip py-3">
              <motion.div
                ref={trackRef}
                style={{ x: maxShift > 0 ? smoothX : 0 }}
                className="sw-track grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-6 xl:gap-7 items-stretch"
              >
                {projects.map((proj, idx) => (
                  <TiltWorkCard
                    key={proj.id}
                    project={proj}
                    index={idx}
                    onSelect={onSelectProject}
                  />
                ))}
              </motion.div>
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
