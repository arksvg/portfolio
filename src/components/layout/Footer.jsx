import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Lock, Unlock } from 'lucide-react';
import { profile } from '../../data/resume';
import { useProjectVisibility } from '../../context/ProjectVisibilityContext';

export default function Footer() {
  const { showClientProjects, openUnlockModal } = useProjectVisibility();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 pb-24 border-t border-zinc-900/10 dark:border-white/[0.08] bg-white/75 dark:bg-[#0a0404]/90 backdrop-blur-md text-zinc-600 dark:text-white/65 transition-colors">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-900/10 dark:border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="font-display text-2xl tracking-wider text-zinc-950 dark:text-white">
              <span>{profile.name}</span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-white/55 max-w-md">
              Associate Cloud Engineer III @ NexTurn
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-heading uppercase tracking-wider">
            <Link to="/" className="hover:text-[#e6192e] dark:hover:text-[#ffd454] transition-colors">Overview</Link>
            <Link to="/projects" className="hover:text-[#e6192e] dark:hover:text-[#ffd454] transition-colors">Projects</Link>
            <Link to="/experience" className="hover:text-[#e6192e] dark:hover:text-[#ffd454] transition-colors">Experience</Link>
            <Link to="/achievements" className="hover:text-[#e6192e] dark:hover:text-[#ffd454] transition-colors">Awards</Link>
            <Link to="/design" className="hover:text-[#e6192e] dark:hover:text-[#ffd454] transition-colors">UI/UX Design</Link>
            <Link to="/contact" className="hover:text-[#e6192e] dark:hover:text-[#ffd454] transition-colors">Contact</Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-white/50">
          <div className="flex items-center gap-3">
            <span>
              <span className="text-[#d91428] dark:text-[#e6192e] font-semibold">©</span>{' '}
              {new Date().getFullYear()} {profile.name}. All rights reserved.
            </span>
            <button
              onClick={openUnlockModal}
              type="button"
              className={`p-1 rounded transition-colors inline-flex items-center justify-center cursor-pointer ${
                showClientProjects
                  ? 'text-[#e6192e]'
                  : 'text-zinc-400 hover:text-zinc-700 dark:text-white/30 dark:hover:text-white/70'
              }`}
              aria-label="Toggle client project visibility"
              title="Security Console"
            >
              {showClientProjects ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            </button>
          </div>

          <button
            onClick={scrollToTop}
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900/[0.04] dark:bg-white/[0.05] border border-zinc-900/10 dark:border-white/10 hover:border-[#e6192e] text-zinc-700 dark:text-white/75 hover:text-[#e6192e] dark:hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
