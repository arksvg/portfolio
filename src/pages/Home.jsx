import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass, LayoutGrid, Server, Zap, Rocket,
  Cpu, FileSearch, Layers, Wand2,
  X, ExternalLink, Copy, Check, Building2, Calendar,
  ArrowRight, FileDown
} from 'lucide-react';
import {
  profile,
  clientProjects,
  coreProjects,
  achievementsData,
  certificationsData
} from '../data/resume';
import LanyardBadge from '../components/LanyardBadge';
import RotatingCircleBadge from '../components/RotatingCircleBadge';
import LifeBeyondWorkBoard from '../components/LifeBeyondWorkBoard';
import SelectedWorkSection from '../components/SelectedWorkSection';
import StackUnwrapSection from '../components/StackUnwrapSection';
import { Reveal, staggerContainer, staggerItem, EASE_OUT } from '../components/Motion';
import { useTheme } from '../context/ThemeContext';

const SHOW_HOME_ACHIEVEMENTS = false;
const HERO_NAME_FIRST = 'RATNAKUMAR';
const HERO_NAME_LAST = 'ATHINARAYANAN';
const HERO_NAME_TOTAL = HERO_NAME_FIRST.length + HERO_NAME_LAST.length;

export default function Home({ onToast, preloaderDone = true }) {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [previewAchievement, setPreviewAchievement] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const [typedChars, setTypedChars] = useState(0);
  const heroStageRef = useRef(null);
  const [heroScale, setHeroScale] = useState(0.72);

  useEffect(() => {
    if (!preloaderDone) return;
    setTypedChars(0);
    let intervalId;
    const startDelay = setTimeout(() => {
      setTypedChars(1);
      intervalId = setInterval(() => {
        setTypedChars((prev) => {
          if (prev >= HERO_NAME_TOTAL) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 55);
    }, 150);

    return () => {
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, [preloaderDone]);

  useEffect(() => {
    const updateHeroScale = () => {
      if (!heroStageRef.current) return;
      const wScale = heroStageRef.current.clientWidth / 1920;
      const hScale = window.innerHeight / 1200;
      setHeroScale(Math.max(0.5, Math.min(wScale, hScale)));
    };
    updateHeroScale();
    window.addEventListener('resize', updateHeroScale);
    return () => window.removeEventListener('resize', updateHeroScale);
  }, []);

  const handleCopy = (value, label, key) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
    onToast?.({ message: `${label} copied to clipboard!` });
  };

  // 5 Workflow Cards ("FROM IDEAS TO PRODUCTION" - UI/UX, React & Java)
  const processSteps = [
    {
      icon: Compass,
      title: 'UI/UX & Flows',
      desc: 'Translate product goals into intuitive Figma wireframes, user journeys, and clean design systems.'
    },
    {
      icon: LayoutGrid,
      title: 'React & TypeScript',
      desc: 'Build responsive, modular UI components with React, Redux Toolkit, Material UI, and Tailwind CSS.'
    },
    {
      icon: Server,
      title: 'Java & Spring Boot',
      desc: 'Architect scalable REST microservices, JPA/Hibernate persistence, and role-based API security.'
    },
    {
      icon: Zap,
      title: 'State & Performance',
      desc: 'Integrate RTK Query pipelines, optimize Canvas rendering, and eliminate UI & API bottlenecks.'
    },
    {
      icon: Rocket,
      title: 'CI/CD & Cloud Ship',
      desc: 'Deliver production builds with automated GitHub Actions pipelines, testing, and cloud readiness.'
    }
  ];

  // Shipped Flagship Projects (4 Featured Projects)
  const careSpace = clientProjects.find((p) => p.id === 'care_space');
  const reclaimz = clientProjects.find((p) => p.id === 'reclaimz');
  const nextBiller = coreProjects.find((p) => p.id === 'nextbiller');
  const nexus2027 = clientProjects.find((p) => p.id === 'nexus_2027');

  const shippedProjects = [
    careSpace && {
      ...careSpace,
      displayTitle: 'Care Space',
      badges: ['Product', 'Healthcare', 'Web'],
      shortSummary:
        'Production healthcare platform featuring real-time 33-point MediaPipe pose & gesture tracking rendered smoothly on Canvas + Redux.'
    },
    reclaimz && {
      ...reclaimz,
      displayTitle: 'Reclaimz',
      badges: ['Product', 'FinTech', 'Web'],
      shortSummary:
        'Enterprise revenue-cycle & claims analytics command center built with React, TypeScript, AG Grid, RTK Query, and AWS Amplify MFA.'
    },
    nextBiller && {
      ...nextBiller,
      displayTitle: 'NexTBiller',
      badges: ['AI Platform', 'B2B', 'PWA'],
      shortSummary:
        'Automated SOW parser, Zoho attendance auto-billing, and Gemini AI financial approval platform with multi-currency ECB FX invoicing.'
    },
    nexus2027 && {
      ...nexus2027,
      displayTitle: 'NexTurn NEXUS 2027',
      badges: ['React + AntD', 'Vite', 'Responsive'],
      shortSummary:
        'Responsive Sports Day & Gala Night event portal built with React, Ant Design, Vite, and JavaScript featuring live countdowns and venue maps.'
    }
  ].filter(Boolean);

  // 5 AI Capabilities Cards ("RATNAKUMAR INTELLIGENCE X ARTIFICIAL INTELLIGENCE")
  const aiPillars = [
    {
      icon: Cpu,
      title: 'AI & Computer Vision',
      bullets: [
        'MediaPipe 33-point landmarks',
        'Real-time canvas pose tracking',
        'Touch-free healthcare UX'
      ]
    },
    {
      icon: FileSearch,
      title: 'LLM & SOW Parsing',
      bullets: [
        'Gemini AI contract extraction',
        'Parse PDF, XLSX & EML files',
        'Automate variance insights'
      ]
    },
    {
      icon: Layers,
      title: 'Fullstack Architecture',
      bullets: [
        'Scalable React & Redux UI',
        'Spring Boot REST microservices',
        'High-speed API tuning'
      ]
    },
    {
      icon: Wand2,
      title: 'UX & Prototyping',
      bullets: [
        'Explore UI variations fast',
        'Validate interaction patterns',
        'Refine component systems'
      ]
    },
    {
      icon: Rocket,
      title: 'CI/CD & Cloud Delivery',
      bullets: [
        'Automated GitHub Actions',
        'Zero-downtime release flows',
        'Production telemetry & QA'
      ]
    }
  ];

  // 8 Achievement Cards (4x2 Grid matching Figma)
  const topAchievements = [
    {
      title: 'UYIR State Hackathon - 1st Prize',
      issuer: 'Govt. of Tamil Nadu',
      year: '2025',
      image: achievementsData.find((a) => a.id === 'uyir_hackathon')?.image,
      data: achievementsData.find((a) => a.id === 'uyir_hackathon')
    },
    {
      title: 'Youth Action Hackathon - 2nd Runner Up',
      issuer: 'Trichy City Corp',
      year: '2026',
      image: achievementsData.find((a) => a.id === 'youth_action_hackathon')?.image,
      data: achievementsData.find((a) => a.id === 'youth_action_hackathon')
    },
    {
      title: 'NextHack MobAiThon - 2nd Place',
      issuer: 'NexTurn',
      year: '2026',
      image: achievementsData.find((a) => a.id === 'mobai_hackathon')?.image,
      data: achievementsData.find((a) => a.id === 'mobai_hackathon')
    },
    {
      title: 'On The Spot (OTS) Award',
      issuer: 'NexTurn',
      year: '2024',
      image: achievementsData.find((a) => a.id === 'ots_award')?.image,
      data: achievementsData.find((a) => a.id === 'ots_award')
    },
    {
      title: 'SIH Internal Jury Evaluator',
      issuer: 'Saranathan College',
      year: '2026',
      image: achievementsData.find((a) => a.id === 'sih_jury_2026')?.image,
      data: achievementsData.find((a) => a.id === 'sih_jury_2026')
    },
    {
      title: 'Keynote Speaker - Placement Roadmap',
      issuer: 'VCET Madurai',
      year: '2026',
      image: achievementsData.find((a) => a.id === 'vcet_neural_forum_2026')?.image,
      data: achievementsData.find((a) => a.id === 'vcet_neural_forum_2026')
    },
    {
      title: 'Best Outgoing Student Award',
      issuer: 'Saranathan College',
      year: '2023',
      image: achievementsData.find((a) => a.id === 'valedictorian_honor')?.image,
      data: achievementsData.find((a) => a.id === 'valedictorian_honor')
    },
    {
      title: 'Best NSS Volunteer Award',
      issuer: 'Anna University',
      year: '2021',
      image: achievementsData.find((a) => a.id === 'nss_award')?.image,
      data: achievementsData.find((a) => a.id === 'nss_award')
    }
  ].filter((item) => item.image);

  const showcasePreviewImage = certificationsData[0]?.logo || '/assets/nextbiller_preview.png';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="w-full overflow-x-clip"
    >
      {/* ================================================================== */}
      {/* 1. HERO SECTION (Proportional Cross-Device Desktop + Current Mobile) */}
      {/* ================================================================== */}
      <section
        id="hero"
        ref={heroStageRef}
        className="dark hero-stage relative w-full min-h-[640px] lg:min-h-[600px] overflow-hidden bg-[#0a0404] text-white"
      >
        {/* Dark Mode: Crimson Studio Canvas */}
        <div
          aria-hidden="true"
          className="hidden dark:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 68% 65% at 50% 48%, #6d0407 0%, #360204 50%, #0a0404 100%)'
          }}
        />
        {/* Light Mode: Crisp Studio Ivory Base */}
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(217, 20, 40, 0.055) 0%, rgba(247, 246, 245, 0.75) 55%, #f7f6f5 100%)'
          }}
        />

        {/* Shared Desktop Full Suit Portrait (Both Dark & Light Mode) */}
        <div
          aria-hidden="true"
          className="hero-portrait-desktop hidden lg:flex absolute inset-x-0 justify-center items-end pointer-events-none select-none"
        >
          <img
            src="/assets/figma/hero_suit_bg.jpg"
            alt={profile.name}
            className="h-full w-auto max-w-none object-contain object-bottom"
            style={{
              maskImage: 'radial-gradient(ellipse 52% 60% at 50% 47%, black 38%, transparent 74%)',
              WebkitMaskImage: 'radial-gradient(ellipse 52% 60% at 50% 47%, black 38%, transparent 74%)'
            }}
          />
        </div>

        {/* Side & Bottom Edge Fades for Crisp Text Contrast */}
        <div
          aria-hidden="true"
          className="hidden dark:block absolute inset-x-0 bottom-0 h-24 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(10,4,4,0) 0%, #0a0404 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden hidden lg:block absolute inset-y-0 left-0 w-[40%] pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, #f7f6f5 42%, rgba(247,246,245,0.85) 72%, rgba(247,246,245,0) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden hidden lg:block absolute inset-y-0 right-0 w-[28%] pointer-events-none"
          style={{
            background: 'linear-gradient(270deg, #f7f6f5 38%, rgba(247,246,245,0.82) 72%, rgba(247,246,245,0) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-x-0 top-0 h-20 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(247,246,245,0.92) 0%, rgba(247,246,245,0) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-x-0 bottom-0 h-20 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(247,246,245,0) 0%, #f7f6f5 100%)'
          }}
        />

        {/* Desktop & Mobile Hero Container */}
        <div className="hero-container-desktop relative z-20 w-full mx-auto h-full px-6 sm:px-10 pt-24 pb-24">
          {/* 1) LEFT ZONE */}
          <div className="hero-left-zone w-full space-y-3 lg:space-y-0 text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="flex items-center gap-2.5"
            >
              <span className="hero-hello-txt font-script text-[28px] sm:text-[32px] leading-none text-[#12090a] dark:text-white">
                Hello, I&apos;m
              </span>
              <motion.img
                src="/assets/figma/waving_hand.png"
                alt="Wave"
                animate={{ rotate: [0, 14, -8, 12, 0] }}
                transition={{ repeat: Infinity, repeatDelay: 2.8, duration: 1.1, ease: 'easeInOut' }}
                style={{ transformOrigin: '70% 80%' }}
                className="hero-wave-img w-7 h-8 object-contain"
              />
            </motion.div>

            <h1 className="hero-title-txt relative font-display text-[42px] sm:text-[56px] leading-[0.92] tracking-[1.2px] sm:tracking-[1.8px] text-[#12090a] dark:text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.08)] dark:drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
              {/* Invisible placeholder reserves 2-line height so layout never shifts while typing */}
              <span aria-hidden="true" className="block whitespace-nowrap invisible select-none">
                {HERO_NAME_FIRST}
                <br />
                {HERO_NAME_LAST}
              </span>
              <span className="absolute inset-0 block whitespace-nowrap">
                {HERO_NAME_FIRST.slice(0, Math.min(typedChars, HERO_NAME_FIRST.length))}
                {typedChars <= HERO_NAME_FIRST.length && typedChars < HERO_NAME_TOTAL && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] h-[0.78em] bg-[#ffd454] align-baseline ml-1 animate-pulse"
                  />
                )}
                <br />
                <span className="text-[#d91428] dark:text-white">
                  {typedChars > HERO_NAME_FIRST.length
                    ? HERO_NAME_LAST.slice(0, typedChars - HERO_NAME_FIRST.length)
                    : ''}
                </span>
                {typedChars > HERO_NAME_FIRST.length && typedChars < HERO_NAME_TOTAL && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] h-[0.78em] bg-[#ffd454] align-baseline ml-1 animate-pulse"
                  />
                )}
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
              className="hero-role-txt font-heading font-bold text-[#b45309] dark:text-[#ffd454] text-[10.5px] sm:text-[12px] tracking-[1.4px] uppercase leading-[19px]"
            >
              <p>Associate Cloud Engineer III</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
              className="hero-summary-txt font-heading font-normal text-zinc-700 dark:text-[#d4d4d4] text-[12px] sm:text-[13px] leading-[19px] max-w-[420px]"
            >
              {profile.summary}
            </motion.p>

            {/* Mobile Portrait Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT }}
              className="lg:hidden flex justify-center py-2"
            >
              <div className="relative w-full max-w-[340px] h-[230px] rounded-2xl overflow-hidden border border-zinc-900/10 dark:border-white/15 shadow-lg">
                <img
                  src="/assets/figma/hero_suit_bg.jpg"
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Single-Row CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE_OUT }}
              className="hero-actions-zone flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="hero-cta-pill shimmer-btn h-[38px] px-4 text-white font-heading font-bold text-[10.5px] tracking-[1.2px] uppercase whitespace-nowrap shrink-0"
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
              </motion.a>

              <motion.a
                href={profile.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="hero-cta-pill shimmer-btn h-[38px] px-4 text-white font-heading font-bold text-[10.5px] tracking-[1.2px] uppercase whitespace-nowrap shrink-0"
              >
                <span>DOWNLOAD CV</span>
                <FileDown className="w-3.5 h-3.5" strokeWidth={2} />
              </motion.a>
            </motion.div>
          </div>

          {/* 2) TOP-RIGHT: Rotating Circle Badge + Hanging Lanyard ID Card */}
          <div className="hero-badge-zone hidden lg:flex items-center justify-center z-20 pointer-events-none">
            <RotatingCircleBadge className="w-full h-full" />
          </div>

          <div className="hero-lanyard-zone hidden lg:block z-20 pointer-events-none">
            <div
              className="origin-top-right pointer-events-auto"
              style={{ transform: `scale(${(heroScale * 1.12).toFixed(4)})` }}
            >
              <LanyardBadge />
            </div>
          </div>

          {/* 3) MID-RIGHT QUOTE BOX (Static) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            className={`hero-quote-zone mt-6 lg:mt-0 rounded-[13px] p-3.5 flex items-start gap-2 backdrop-blur-[18px] backdrop-saturate-[180%] border transition-colors duration-300 ${
              isDark
                ? 'bg-black/68 border-white/[0.15] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)]'
                : 'bg-white/92 border-white/85 shadow-[0_16px_38px_-10px_rgba(10,4,4,0.45),inset_0_1px_0_rgba(255,255,255,0.95)]'
            }`}
          >
            <span className="text-[#e6192e] text-sm leading-none mt-0.5 shrink-0">✦</span>
            <p
              className={`hero-quote-txt font-heading text-[11px] leading-[17px] ${
                isDark ? 'text-white/85' : 'text-zinc-900 font-medium'
              }`}
            >
              I engineer scalable web systems &amp; intuitive digital experiences that turn complex ideas into memorable products.
            </p>
          </motion.div>

          {/* 4) RIGHT STATS (3+ YRS, 10+, B.TECH) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT }}
            className="hero-stats-zone relative z-30 mt-6 lg:mt-0 w-full sm:w-[215px] space-y-2.5 lg:space-y-0"
          >
            <div className="hero-stat-row pb-2 border-b border-zinc-900/15 dark:border-white/15 flex items-center gap-3">
              <div className="hero-stat-num font-display text-[26px] leading-none text-[#b45309] dark:text-[#ffd454] w-[72px] shrink-0">
                3+ YRS
              </div>
              <div className="hero-stat-copy font-heading font-bold text-[11px] leading-[15.5px]">
                <div className="text-zinc-900 dark:text-white">NexTurn, India</div>
                <a
                  href="https://nexturn.com/about-us/#:~:text=Ratnakumar%20A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0284c7] dark:text-[#2ab8ff] hover:underline lowercase group cursor-pointer"
                  title="Find Ratnakumar A on NexTurn About Us"
                >
                  <span>www.nexturn.com</span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2.2} />
                </a>
              </div>
            </div>

            <div className="hero-stat-row pb-2 border-b border-zinc-900/15 dark:border-white/15 flex items-center gap-3">
              <div className="hero-stat-num font-display text-[26px] leading-none text-[#b45309] dark:text-[#ffd454] w-[72px] shrink-0">
                10+
              </div>
              <div className="hero-stat-copy font-heading font-medium text-[11px] leading-[15.5px] text-zinc-700 dark:text-white/90">
                Projects shipped to real world.
              </div>
            </div>

            <div className="hero-stat-row pb-1.5 border-b border-zinc-900/15 dark:border-white/15 flex items-center gap-3">
              <div className="hero-stat-num-sm font-display text-[24px] leading-none text-[#b45309] dark:text-[#ffd454] w-[72px] shrink-0">
                B.TECH
              </div>
              <div className="hero-stat-copy font-heading text-[11px] leading-[15.5px] text-zinc-700 dark:text-white/90">
                <div className="font-semibold">Information Technology</div>
                <div className="text-zinc-500 dark:text-white/70 font-medium">8.98 CGPA</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 2. FROM IDEAS TO PRODUCTION                                        */}
      {/* ================================================================== */}
      <section className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] pt-16 sm:pt-20 lg:pt-24 pb-14 sm:pb-16 lg:pb-20">
        <Reveal>
          <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-12 lg:mb-14">
            FROM IDEAS <span className="text-[#d91428] dark:text-[#e60000]">TO PRODUCTION</span>
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-7 items-stretch"
        >
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                variants={staggerItem}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
                className="glass-panel rounded-[16px] p-6 xl:p-7 h-full min-h-[250px] lg:min-h-[268px] flex flex-col justify-start items-start"
              >
                <div className="flex items-center justify-center text-zinc-800 dark:text-white shrink-0">
                  <Icon className="w-7 h-7" strokeWidth={1.6} />
                </div>

                <h3 className="mt-5 font-heading font-bold text-[13.5px] xl:text-[15px] tracking-[1.2px] xl:tracking-[1.6px] uppercase text-[#12090a] dark:text-white leading-snug">
                  {step.title}
                </h3>

                <p className="mt-3 font-heading font-normal text-[13.5px] xl:text-[14.5px] leading-[21px] xl:leading-[23px] text-zinc-600 dark:text-white/65">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ================================================================== */}
      {/* 3. SELECTED WORK & EXPLORATIONS + CLIENT ECOSYSTEM MARQUEE        */}
      {/* ================================================================== */}
      <SelectedWorkSection
        projects={shippedProjects}
        onSelectProject={(proj) => {
          if (proj?.id) {
            navigate(`/projects/${proj.id}`, { state: { from: 'home' } });
          }
        }}
      />

      {/* ================================================================== */}
      {/* 4. RATNAKUMAR INTELLIGENCE X ARTIFICIAL INTELLIGENCE               */}
      {/* ================================================================== */}
      <section id="ai-works" className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] py-14 sm:py-16 lg:py-20">
        <Reveal>
          <h2 className="w-full text-center font-display text-[36px] sm:text-[52px] xl:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white">
            RATNAKUMAR INTELLIGENCE X <span className="text-[#d91428] dark:text-[#ff1e1e]">ARTIFICIAL INTELLIGENCE</span>
          </h2>

          <p className="mt-6 w-full max-w-none text-center font-heading text-sm sm:text-[16.5px] lg:text-[17.5px] leading-[28px] lg:leading-[33px] text-zinc-600 dark:text-[#aba9a9]">
            AI integration accelerates engineering velocity, synthesises insights, and expands product possibilities. From automated SOW parsing with Gemini AI and 33-point MediaPipe computer vision in healthcare platforms to structuring React &amp; Spring Boot architectures, AI streamlines my workflow and supports informed decision-making - keeping every solution aligned with user needs and enterprise scale.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-7 items-stretch"
        >
          {aiPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={staggerItem}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
                className="glass-panel rounded-[16px] p-6 xl:p-7 h-full min-h-[250px] lg:min-h-[268px] flex flex-col justify-start items-start"
              >
                <div className="flex items-center justify-center text-zinc-800 dark:text-white shrink-0">
                  <Icon className="w-7 h-7" strokeWidth={1.6} />
                </div>

                <h3 className="mt-5 font-heading font-bold text-[13.5px] xl:text-[15px] tracking-[1.2px] xl:tracking-[1.6px] uppercase text-[#12090a] dark:text-white leading-snug">
                  {pillar.title}
                </h3>

                <ul className="mt-3 list-disc pl-4 space-y-1.5 font-heading text-[13.5px] xl:text-[14.5px] leading-[22px] xl:leading-[24px] text-zinc-600 dark:text-white/65">
                  {pillar.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ================================================================== */}
      {/* 5. MY STACK - UNWRAPPED                                            */}
      {/* ================================================================== */}
      <StackUnwrapSection />

      {/* ================================================================== */}
      {/* 6. KEY ACHIEVEMENTS (Hidden on Home; showcased on /achievements)   */}
      {/* ================================================================== */}
      {SHOW_HOME_ACHIEVEMENTS && (
      <section id="achievements" className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] py-14 sm:py-16 lg:py-[clamp(3.25rem,4.5vw,5.25rem)]">
        <Reveal>
          <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-12">
            KEY <span className="text-[#d91428] dark:text-[#ff1e1e]">ACHIEVEMENTS</span>
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
        >
          {topAchievements.map((item) => (
            <motion.div
              key={item.title}
              role="button"
              tabIndex={0}
              variants={staggerItem}
              whileHover={{ y: -5, scale: 1.015, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setPreviewAchievement(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewAchievement(item);
                }
              }}
              aria-label={`View details for ${item.title}`}
              className="glass-surface rounded-[15px] p-6 flex flex-col justify-between gap-4 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#e6192e]/60"
            >
              <div className="space-y-4">
                <div className="w-full h-[150px] rounded-[10px] overflow-hidden bg-zinc-900/90 dark:bg-black/60 border border-zinc-900/10 dark:border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <h3 className="font-heading font-bold text-[15.5px] tracking-[1.2px] uppercase text-[#12090a] dark:text-white leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div>

              <div className="pt-3 border-t border-zinc-900/10 dark:border-white/[0.08] flex items-center justify-between gap-2">
                <div className="font-heading font-semibold text-[13px] text-zinc-500 dark:text-[#a7a7a7] group-hover:text-[#d97706] dark:group-hover:text-[#ffd454] transition-colors flex items-center gap-1.5 min-w-0 truncate">
                  <span className="truncate">{item.issuer}</span>
                  <span>•</span>
                  <span className="font-bold shrink-0">{item.year}</span>
                </div>

                <span className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-[#110b0c] dark:bg-white/10 group-hover:bg-[#e6192e] text-white border border-[#110b0c] dark:border-white/15 group-hover:border-[#e6192e] transition-colors duration-300">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Link
            to="/achievements"
            className="shimmer-btn h-[42px] px-7 text-white font-heading font-bold text-[11px] tracking-[1.54px] uppercase"
          >
            <span>View All {achievementsData.length} Honors &amp; Certifications</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </Link>
        </Reveal>
      </section>
      )}

      {/* ================================================================== */}
      {/* 6. LIFE BEYOND WORK                                                */}
      {/* ================================================================== */}
      <section id="beyond-work" className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] py-14 sm:py-16 lg:py-[clamp(3.25rem,4.5vw,5.25rem)]">
        <Reveal>
          <h2 className="text-center font-display text-[44px] sm:text-[60px] leading-none tracking-[2px] uppercase text-[#12090a] dark:text-white mb-12">
            LIFE <span className="text-[#d91428] dark:text-[#ff1e1e]">BEYOND WORK</span>
          </h2>
        </Reveal>

        <LifeBeyondWorkBoard />
      </section>

      {/* ================================================================== */}
      {/* 7. CONTACT CTA CARD                                                */}
      {/* ================================================================== */}
      <section id="contact" className="max-w-[1620px] mx-auto px-6 sm:px-10 lg:px-[7.8125vw] pt-10 pb-6">
        <Reveal>
          <div className="glass-panel rounded-[21px] px-6 sm:px-12 lg:px-14 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-[40px] sm:text-[48px] leading-[1.18] tracking-[1px] uppercase text-zinc-800 dark:text-[#bebebe]">
                LET&apos;S BUILD TOGETHER WITH YOUR FRIENDLY CHAOS CREATOR{' '}
                <span className="text-[#d91428] dark:text-[#ff1e1e]">✦</span>
              </h2>

              <p className="font-heading font-light text-lg sm:text-[20px] tracking-[0.6px] text-zinc-600 dark:text-[#b4b4b4]">
                Have an idea? Let&apos;s bring it to life!
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="shimmer-btn h-[50px] px-7 text-white font-heading font-bold text-[13px] tracking-[2px] uppercase"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </a>
                <Link
                  to="/contact"
                  className="shimmer-btn h-[50px] px-6 text-white font-heading font-bold text-[13px] tracking-[2px] uppercase"
                >
                  <span>CONTACT FORM</span>
                </Link>
              </div>
            </div>

            {/* Center 4 Cols: Contact Items */}
            <div className="lg:col-span-4 space-y-4">
              <button
                type="button"
                onClick={() => handleCopy(profile.contact.email, 'Email', 'email')}
                className="w-full flex items-center gap-4 text-left group cursor-pointer transition-transform duration-200 hover:translate-x-1"
              >
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_email.svg" alt="Email" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white flex items-center gap-2 truncate">
                  <span className="truncate">{profile.contact.email}</span>
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-40 group-hover:opacity-80 shrink-0 transition-opacity" />
                  )}
                </span>
              </button>

              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition-transform duration-200 hover:translate-x-1"
              >
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_insta.svg" alt="Instagram" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white">
                  @arksvg
                </span>
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition-transform duration-200 hover:translate-x-1"
              >
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_linkedin.svg" alt="LinkedIn" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white truncate">
                  linkedin.com/in/arksvg
                </span>
              </a>

              <a
                href={profile.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition-transform duration-200 hover:translate-x-1"
              >
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_whatsapp.svg" alt="WhatsApp" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white">
                  {profile.contact.phone}
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-full border border-zinc-900/15 dark:border-white/15 flex items-center justify-center shrink-0">
                  <img src="/assets/figma/contact_location.svg" alt="Location" className="w-5 h-5 invert dark:invert-0" />
                </span>
                <span className="font-heading text-base sm:text-[18px] text-[#12090a] dark:text-white">
                  {profile.contact.location}
                </span>
              </div>
            </div>

            {/* Right 3 Cols: Showcase Preview Card */}
            <div className="lg:col-span-3">
              <Link
                to="/about"
                aria-label="Explore About and Engineering Journey"
                className="block relative h-[220px] rounded-[13px] bg-[#06112b] border border-zinc-900/15 dark:border-white/15 overflow-hidden group shadow-lg"
              >
                <img
                  src="/assets/stage_thinking_portrait.jpg"
                  alt={profile.name}
                  className="absolute right-0 top-0 h-full w-[78%] object-cover object-[50%_18%]"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(95deg, #050c22 0%, rgba(5,12,34,0.92) 38%, rgba(5,12,34,0.45) 62%, rgba(5,12,34,0.12) 100%), linear-gradient(180deg, rgba(5,12,34,0.1) 55%, rgba(5,12,34,0.85) 100%)'
                  }}
                />
                <div className="relative z-10 p-5 h-full flex flex-col justify-between max-w-[62%]">
                  <div>
                    <div className="font-script text-lg text-[#ffd454]">Ratnakumar A</div>
                    <div className="font-display text-2xl leading-[0.95] tracking-[0.5px] text-white mt-1 uppercase">
                      THINK DEEP.
                      <br />
                      BUILD BOLD.
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-bold uppercase tracking-wider text-white/90">
                    <span>Explore Journey</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </span>
                </div>
                {showcasePreviewImage && <span className="sr-only">{showcasePreviewImage}</span>}
              </Link>
            </div>
          </div>
          </div>
        </Reveal>
      </section>

      {/* Achievement Lightbox Modal */}
      <AnimatePresence>
        {previewAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewAchievement(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl bg-white dark:bg-[#120a0a] border border-zinc-900/15 dark:border-white/15 overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.45)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setPreviewAchievement(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 z-10 p-2 rounded-lg bg-black/70 hover:bg-[#e6192e] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-full max-h-[380px] bg-zinc-950 flex items-center justify-center overflow-hidden border-b border-zinc-900/10 dark:border-white/10">
                <img
                  src={previewAchievement.image}
                  alt={previewAchievement.title}
                  className="w-full max-h-[380px] object-contain"
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#d91428] dark:text-[#ffd454] font-heading font-semibold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    {previewAchievement.issuer}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {previewAchievement.year}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-zinc-950 dark:text-white">
                  {previewAchievement.title}
                </h3>

                {previewAchievement.data?.description && (
                  <p className="text-sm text-zinc-600 dark:text-white/70 leading-relaxed">
                    {previewAchievement.data.description}
                  </p>
                )}

                {previewAchievement.data?.links?.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {previewAchievement.data.links.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900/[0.05] dark:bg-white/[0.06] hover:bg-[#e6192e] border border-zinc-900/15 dark:border-white/15 hover:border-[#e6192e] text-xs font-medium text-zinc-800 dark:text-white hover:text-white transition-colors"
                      >
                        <span>{lnk.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
