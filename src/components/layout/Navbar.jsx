import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { profile } from '../../data/resume';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const renderToggleIcon = (isExpanded) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 text-zinc-700 dark:text-[#dedede] transition-transform duration-200"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M3 18h18" />
      {isExpanded ? (
        <>
          {/* Left arrow inside hamburger -> collapse */}
          <path d="M10 12h11" />
          <path d="M7 9l-3 3 3 3" />
        </>
      ) : (
        <>
          {/* Right arrow inside hamburger -> expand */}
          <path d="M3 12h11" />
          <path d="M17 9l3 3-3 3" />
        </>
      )}
    </svg>
  );

  const navItems = [
    { label: 'Home', type: 'scroll', target: 'hero', route: '/' },
    { label: 'About', type: 'route', route: '/about' },
    { label: 'Projects', type: 'route', route: '/projects', scrollId: 'projects' },
    { label: 'How AI Works', type: 'scroll', target: 'ai-works', route: '/', hidden: true },
    { label: 'Achievements', type: 'route', route: '/achievements', scrollId: 'achievements' },
    { label: 'Contact', type: 'route', route: '/contact' }
  ].filter((item) => !item.hidden);

  const isItemActive = (item) => {
    if (item.route === '/about') {
      return location.pathname === '/about' || location.pathname === '/experience';
    }
    if (item.route === '/projects') {
      return location.pathname === '/projects' || location.pathname === '/design';
    }
    return item.type === 'route'
      ? location.pathname === item.route
      : location.pathname === '/' && item.target === 'hero';
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleItemClick = (item) => {
    setMobileOpen(false);
    if (item.type === 'scroll') {
      if (location.pathname === '/') {
        scrollToSection(item.target);
      } else {
        navigate('/');
        setTimeout(() => scrollToSection(item.target), 120);
      }
      return;
    }

    navigate(item.route);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      className="fixed top-3 left-0 right-0 z-50 px-4 pointer-events-none flex flex-col items-center"
    >
      {/* Floating Glass Pill (Light + Dark) */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        className={`pointer-events-auto relative flex items-center justify-between gap-3 sm:gap-4 md:gap-5 h-[42px] md:h-[clamp(42px,2.8vw,48px)] px-2.5 sm:px-3.5 rounded-full backdrop-blur-[18px] backdrop-saturate-[160%] bg-white/82 dark:bg-[#828282]/[0.14] hover:bg-white/92 dark:hover:bg-[#828282]/[0.20] border border-zinc-900/10 dark:border-white/[0.14] hover:border-zinc-900/15 dark:hover:border-white/[0.24] shadow-[0_10px_30px_rgba(18,9,10,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-300 ${
          collapsed ? 'w-[240px] sm:w-[270px]' : 'w-full md:w-auto'
        }`}
      >
        {/* Left Rounded Portrait Avatar + Name */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') scrollToSection('hero');
          }}
          className="flex items-center gap-2 shrink-0 group"
        >
          <div className="relative w-[26px] h-[26px] md:w-[clamp(24px,1.55vw,28px)] md:h-[clamp(24px,1.55vw,28px)] rounded-full overflow-hidden bg-[#2b080d] shrink-0">
            <img
              src="/assets/header-avatar.png"
              alt={profile.name}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
          <span
            className={`font-heading font-semibold text-xs text-zinc-900 dark:text-[#f6f6f6] tracking-wide whitespace-nowrap ${
              collapsed ? 'block' : 'md:hidden'
            }`}
          >
            {profile.name}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        {!collapsed && (
          <nav className="hidden md:flex items-center gap-4 lg:gap-6 px-1">
            {navItems.map((item) => {
              const isActive = isItemActive(item);

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className={`relative py-1 cursor-pointer font-heading text-[11px] lg:text-[clamp(11px,0.75vw,13.5px)] tracking-[0.06em] uppercase whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-bold text-zinc-950 dark:text-white'
                      : 'font-medium text-zinc-600 dark:text-[#f6f6f6]/70 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Controls: Theme Switcher + 3-line Toggle */}
        <div className="flex items-center gap-1 shrink-0">
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9, rotate: 20 }}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-700 dark:text-[#dedede] hover:bg-zinc-900/5 dark:hover:bg-white/10 hover:text-[#e6192e] dark:hover:text-[#ffd454] transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                className="flex items-center justify-center"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 768) {
                setMobileOpen((prev) => !prev);
              } else {
                setCollapsed((prev) => !prev);
              }
            }}
            aria-label="Toggle navigation menu"
            title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-zinc-900/5 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            {/* Mobile (<768px): Left-arrow hamburger when drawer open, Right-arrow hamburger when closed */}
            <span className="md:hidden flex items-center justify-center">
              {renderToggleIcon(mobileOpen)}
            </span>

            {/* Desktop (>=768px): Left-arrow hamburger when expanded (collapse), Right-arrow hamburger when collapsed (expand) */}
            <span className="hidden md:flex items-center justify-center">
              {renderToggleIcon(!collapsed)}
            </span>
          </button>
        </div>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-2.5 w-full max-w-[340px] rounded-2xl bg-white/95 dark:bg-[#120a0a]/95 backdrop-blur-xl border border-zinc-900/10 dark:border-white/15 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-1.5"
          >
            {navItems.map((item) => {
              const isActive = isItemActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl font-heading text-xs uppercase tracking-[0.08em] transition-colors flex items-center justify-between ${
                    isActive
                      ? 'font-bold bg-zinc-900/6 dark:bg-white/10 text-zinc-950 dark:text-white'
                      : 'font-medium text-zinc-600 dark:text-white/70 hover:bg-zinc-900/5 dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              );
            })}

            <div className="pt-2 border-t border-zinc-900/10 dark:border-white/10">
              <a
                href={profile.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#e6192e] hover:bg-[#ff1e1e] text-white font-heading font-bold text-xs uppercase tracking-[0.1em] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
