import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SearchX, X } from 'lucide-react';
import { clientProjects, coreProjects, figmaProjects } from '../data/resume';
import ProjectCard from '../components/ui/ProjectCard';

const HIDDEN_CLIENT_PROJECT_IDS = new Set([
  'sams_culinary',
  'jeeva_associates',
  'dfs_home_bakes',
  'an_microgreens',
  'rubi_masala',
  'varma_sakshi',
  'violinist',
  'sundaram_jewellery'
]);
import useIsMobile from '../hooks/useIsMobile';
import { PageShell, EASE_OUT } from '../components/Motion';

export default function Projects({ initialTab = 'all' }) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabParam || initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (tabParam && ['all', 'client', 'core', 'design'].includes(tabParam)) {
      setActiveTab(tabParam);
    } else if (initialTab && ['all', 'client', 'core', 'design'].includes(initialTab)) {
      setActiveTab(initialTab);
    }
  }, [tabParam, initialTab]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ tab: tabId });
    }
  };

  const activeClientProjects = clientProjects.filter(
    (p) => !HIDDEN_CLIENT_PROJECT_IDS.has(p.id)
  );

  const allProjects = [...activeClientProjects, ...coreProjects];

  const matchesSearch = (item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const nameMatch = (item.name || item.title)?.toLowerCase().includes(q);
    const taglineMatch = (item.tagline || item.subtitle)?.toLowerCase().includes(q);
    const descMatch = item.description?.toLowerCase().includes(q);
    const catMatch = item.category?.toLowerCase().includes(q);
    const techMatch = (item.tech || item.tags)?.some((t) => t.toLowerCase().includes(q));
    return nameMatch || taglineMatch || descMatch || catMatch || techMatch;
  };

  const effectiveTab = isMobile ? 'all' : activeTab;

  const filteredProjects = allProjects.filter((p) => {
    if (effectiveTab === 'client' && !activeClientProjects.some((cp) => cp.id === p.id || cp.name === p.name)) return false;
    if (effectiveTab === 'core' && !coreProjects.some((cp) => cp.id === p.id || cp.title === p.title)) return false;
    return matchesSearch(p);
  });

  const filteredDesigns = figmaProjects.filter(matchesSearch);

  const tabs = [
    { id: 'all', label: `All (${allProjects.length})` },
    { id: 'client', label: `Production & Client (${activeClientProjects.length})` },
    { id: 'core', label: `Hackathons & Tools (${coreProjects.length})` },
    { id: 'design', label: `UI/UX Design (${figmaProjects.length})` }
  ];

  const isDesignTab = effectiveTab === 'design';
  const displayedItems = isDesignTab ? filteredDesigns : filteredProjects;
  const isEmpty = displayedItems.length === 0;

  return (
    <PageShell className="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-16">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
          {isDesignTab ? 'UI/UX & Product Design' : 'Selected Work'}
        </div>
        <h1 className="font-display text-4xl sm:text-6xl tracking-[2px] text-[#12090a] dark:text-white uppercase">
          {isDesignTab ? (
            <>
              FIGMA PROTOTYPES &amp;{' '}
              <span className="text-[#d91428] dark:text-[#e6192e]">UI/UX DESIGN</span>
            </>
          ) : (
            <>
              PROJECTS &amp;{' '}
              <span className="text-[#d91428] dark:text-[#e6192e]">CLIENT WORK</span>
            </>
          )}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#c6c6c6] max-w-2xl leading-relaxed">
          {isDesignTab
            ? 'Interactive prototypes, app redesign concepts, design systems, and user flows crafted in Figma.'
            : 'Production healthcare and fintech platforms, modular ERP systems, client websites, UI/UX case studies, and hackathon builds.'}
        </p>
      </div>

      {/* Underline Filter Tabs (Desktop only; mobile defaults to All) & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-900/10 dark:border-white/[0.08] pb-3">
        <div className="hidden md:flex items-center gap-2 w-auto overflow-x-auto -mb-3 pb-0">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`relative px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="projects-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#e6192e] shadow-[0_0_12px_rgba(230,25,46,0.55)] dark:shadow-[0_0_12px_rgba(230,25,46,0.75)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" strokeWidth={1.75} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isDesignTab ? 'Filter Figma prototypes...' : 'Filter by stack or keyword...'}
            className="w-full pl-9 pr-8 py-2 text-xs rounded-lg glass-panel text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-400 focus:outline-none focus:border-[#e6192e] transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>

      {/* Empty Search State or Cards Grid */}
      {isEmpty ? (
        <div className="min-h-[260px] flex flex-col items-center justify-center p-8 rounded-2xl glass-panel text-center">
          <SearchX className="w-9 h-9 text-zinc-400 mb-3" strokeWidth={1.75} />
          <h3 className="font-heading font-semibold text-base text-zinc-800 dark:text-zinc-200">
            {isDesignTab ? 'No matching UI/UX designs' : 'No matching projects'}
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            {isDesignTab
              ? 'Try searching for "Figma", "Login", or "Redesign".'
              : 'Try searching for "React", "Ant Design", "Spring Boot", or "Vercel".'}
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedItems.map((proj) => (
            <motion.div
              layout
              key={proj.id || proj.name || proj.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              <ProjectCard
                project={proj}
                onSelect={(item) => {
                  if (item?.id) {
                    navigate(`/projects/${item.id}`, { state: { from: 'projects' } });
                  }
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </PageShell>
  );
}
