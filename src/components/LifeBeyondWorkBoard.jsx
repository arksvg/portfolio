import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Pin, ArrowUpRight, Film, Terminal } from 'lucide-react';
import { profile } from '../data/resume';
import { staggerContainer, staggerItem, EASE_OUT } from './Motion';

function PushPin({ color = 'red', onUnpin, label = 'card' }) {
  const gradients = {
    red: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(228,64,42,1) 25%, rgba(148,42,27,1) 100%)',
    blue: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(42,123,209,1) 25%, rgba(27,80,136,1) 100%)',
    purple: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(123,92,214,1) 25%, rgba(80,60,139,1) 100%)',
    green: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(46,158,107,1) 25%, rgba(30,103,70,1) 100%)',
    yellow: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(242,183,5,1) 25%, rgba(157,119,3,1) 100%)'
  };

  return (
    <motion.button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onUnpin?.();
      }}
      whileHover={{ scale: 1.25, y: -2 }}
      whileTap={{ scale: 0.9 }}
      aria-label={`Unpin ${label}`}
      title={`Click pin to unpin "${label}"`}
      className="group/pin absolute -top-3 left-1/2 -translate-x-1/2 w-[24px] h-[24px] rounded-full shadow-[3px_6px_6px_rgba(40,20,0,0.45)] z-30 cursor-pointer ring-2 ring-white/40 hover:ring-white focus:outline-none focus:ring-white"
      style={{ backgroundImage: gradients[color] || gradients.red }}
    >
      <span className="pointer-events-none opacity-0 group-hover/pin:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-zinc-950/90 text-[10px] font-heading font-semibold text-white whitespace-nowrap shadow">
        Unpin
      </span>
    </motion.button>
  );
}

function Polaroid({
  src,
  caption,
  baseRotate = 0,
  pinColor,
  className = '',
  imgClassName = 'object-top',
  boardRef,
  onUnpin,
  onDragMoved
}) {
  return (
    <motion.figure
      layout
      variants={staggerItem}
      initial={{ opacity: 0, scale: 0.9, rotate: baseRotate }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: baseRotate }}
      exit={{ opacity: 0, scale: 0.78, y: 24, rotate: baseRotate + 10, transition: { duration: 0.22 } }}
      drag
      dragConstraints={boardRef}
      dragMomentum={false}
      dragElastic={0.1}
      onDragEnd={onDragMoved}
      whileHover={{
        scale: 1.05,
        rotate: 0,
        y: -4,
        zIndex: 35,
        transition: { type: 'spring', stiffness: 320, damping: 22 }
      }}
      whileDrag={{
        scale: 1.07,
        rotate: 0,
        zIndex: 50,
        cursor: 'grabbing'
      }}
      className={`relative bg-white p-2.5 pb-3 shadow-[0_28px_45px_-22px_rgba(60,30,0,0.55)] cursor-grab active:cursor-grabbing select-none ${className}`}
    >
      <PushPin color={pinColor} onUnpin={onUnpin} label={caption} />
      <div className="w-full aspect-[5/5.5] overflow-hidden bg-zinc-200 pointer-events-none">
        <img
          src={src}
          alt={caption}
          className={`w-full h-full object-cover ${imgClassName}`}
          loading="lazy"
          draggable={false}
        />
      </div>
      <figcaption className="pt-2.5 pb-1 text-center font-hand font-bold text-[19px] sm:text-[21px] leading-[1.1] text-[#2b3a4e]">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

const BOARD_ITEMS = [
  { id: 'photo_laugh', label: 'Mid-laugh Polaroid' },
  { id: 'photo_stage', label: 'College stage Polaroid' },
  { id: 'cinema_ticket', label: 'Movie Freak Screen' },
  { id: 'notepad', label: 'Off the clock Note' },
  { id: 'vinyl', label: 'Veezha Veera Vinyl' },
  { id: 'boarding_pass', label: 'IndiGo Boarding Pass' },
  { id: 'photo_hackathon', label: 'Hackathon Days' },
  { id: 'photo_talk', label: 'Sharing what I know' },
  { id: 'photo_trichy', label: 'Trichy podium night' },
  { id: 'sticky_note', label: '40 Tabs Sticky Note' },
  { id: 'devtools_card', label: 'DevTools Console & Network' }
];

export default function LifeBeyondWorkBoard() {
  const boardRef = useRef(null);
  const [unpinnedIds, setUnpinnedIds] = useState([]);
  const [hasMoved, setHasMoved] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const [activeDevTab, setActiveDevTab] = useState('console');

  const isPinned = (id) => !unpinnedIds.includes(id);

  const handleUnpin = (id) => {
    setUnpinnedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handlePinBack = (id) => {
    setUnpinnedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleResetBoard = () => {
    setUnpinnedIds([]);
    setHasMoved(false);
    setResetVersion((v) => v + 1);
  };

  const unpinnedItems = BOARD_ITEMS.filter((item) => unpinnedIds.includes(item.id));
  const isDirty = unpinnedIds.length > 0 || hasMoved;

  return (
    <motion.div
      ref={boardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="corkboard-surface relative rounded-[28px] p-5 sm:p-8 lg:p-10 overflow-hidden"
    >
      {/* Subtle warm radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(255,236,200,0.35) 0%, rgba(255,236,200,0) 55%)'
        }}
      />

      {/* Top Interactive Bar: Hint/Pinned Tray Left + Reset Button Top-Right */}
      <div className="relative z-40 flex flex-wrap items-center justify-between gap-3 mb-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#241306]/70 border border-white/15 text-[11px] font-heading font-semibold text-[#ffe8c8] backdrop-blur-sm shadow-xs">
            <Pin className="w-3 h-3 text-[#ffd454]" strokeWidth={2.2} />
            <span>Click any pin to unpin • Drag cards on board</span>
          </span>

          <AnimatePresence>
            {unpinnedItems.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, scale: 0.85, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePinBack(item.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white text-[#13233a] text-[11px] font-heading font-bold shadow-sm border border-[#9a6b3f]/40 cursor-pointer transition-colors"
                title={`Re-pin "${item.label}" to board`}
              >
                <Pin className="w-3 h-3 text-[#e6192e]" strokeWidth={2.2} />
                <span>+ {item.label}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {/* Top-Right Corner Reset Button */}
        <motion.button
          type="button"
          onClick={handleResetBoard}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Reset all pinned cards and positions"
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-heading font-bold text-[11px] uppercase tracking-wider shadow-md border transition-colors cursor-pointer shrink-0 ${
            isDirty
              ? 'bg-[#e6192e] hover:bg-[#ff1e1e] text-white border-white/30'
              : 'bg-[#241306]/85 hover:bg-[#150a02] text-[#ffe8c8] border-white/20'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span>Reset Board</span>
        </motion.button>
      </div>

      {/* Responsive Interactive Collage Grid */}
      <motion.div
        key={resetVersion}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8 items-start min-h-[360px]"
      >
        {/* Column 1: Big Polaroid + College Stage Polaroid */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-8 items-center">
          <AnimatePresence>
            {isPinned('photo_laugh') && (
              <Polaroid
                key="photo_laugh"
                src="/assets/life_mid_laugh.jpg"
                caption="me, probably mid-laugh"
                baseRotate={-4}
                pinColor="red"
                className="w-[220px] sm:w-[240px]"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_laugh')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_stage') && (
              <Polaroid
                key="photo_stage"
                src="/assets/feed_4.jpg"
                caption="Back to college stage"
                baseRotate={3}
                pinColor="yellow"
                className="w-[205px] sm:w-[220px]"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_stage')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {/* Real-Time Theater Screen - Movie Freak Card */}
            {isPinned('cinema_ticket') && (
              <motion.div
                key="cinema_ticket"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.9, rotate: -2.5 }}
                animate={{ opacity: 1, scale: 1, rotate: -2.5 }}
                exit={{ opacity: 0, scale: 0.78, y: 24, rotate: -10, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ scale: 1.04, rotate: 0, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
                whileDrag={{ scale: 1.06, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative w-[225px] sm:w-[240px] bg-white p-2.5 pb-3 shadow-[0_28px_45px_-22px_rgba(60,30,0,0.55)] cursor-grab active:cursor-grabbing select-none group"
              >
                <PushPin color="red" onUnpin={() => handleUnpin('cinema_ticket')} label="Movie Freak Screen" />

                {/* Real-Time Theater Screen Photo */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-950 pointer-events-none">
                  <img
                    src="/assets/cinema_theater_screen.jpg"
                    alt="Movie theater screen view"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    draggable={false}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30"
                  />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 border border-white/20 text-[8.5px] font-heading font-bold uppercase tracking-[1.2px] text-[#ffd454] backdrop-blur-xs">
                    <Film className="w-2.5 h-2.5" />
                    <span>Personal Choice</span>
                  </span>
                </div>

                {/* Caption & Personal Preference Note */}
                <div className="pt-2.5 px-1 text-center">
                  <div className="font-cork font-extrabold text-[19px] leading-none text-[#13233a]">
                    movie freak
                  </div>
                  <p className="mt-1.5 font-cork font-semibold text-[13.5px] leading-[1.25] text-[#2b3a4e]">
                    Personally, the movie experience itself is enough for me - not about the theatre hype.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Column 2: Ruled Paper Notepad + Vinyl Record + Boarding Pass */}
        <div className="md:col-span-8 lg:col-span-5 flex flex-col gap-8 items-center">
          <AnimatePresence>
            {/* Lined Notepad Paper */}
            {isPinned('notepad') && (
              <motion.div
                key="notepad"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.92, rotate: 1.5 }}
                animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
                exit={{ opacity: 0, scale: 0.8, y: 24, rotate: 8, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                whileDrag={{ scale: 1.03, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative ruled-paper w-full max-w-[460px] rounded-xs px-8 sm:px-11 py-7 shadow-[0_28px_40px_-22px_rgba(60,30,0,0.6)] cursor-grab active:cursor-grabbing select-none"
              >
                <PushPin color="blue" onUnpin={() => handleUnpin('notepad')} label="Off the clock Note" />
                <p className="font-cork font-bold text-[12px] tracking-[2px] uppercase text-[#ff6b4a]">
                  Off the clock
                </p>
                <h3 className="mt-1.5 font-cork font-extrabold text-[26px] sm:text-[30px] leading-[1.08] tracking-[-0.8px] text-[#13233a]">
                  Hi, I&apos;m Ratnakumar. Not the work version.
                </h3>

                <div className="mt-4">
                  <div className="font-cork font-semibold text-[20px] sm:text-[22px] text-[#13233a]">
                    Things I can&apos;t stop doing
                  </div>
                  <ul className="mt-1 space-y-0.5 pl-5 list-disc font-cork font-medium text-[15px] sm:text-[17px] leading-[31px] text-[#2b3a4e]">
                    <li>Building weekend apps at 2 AM</li>
                    <li>Long drives, music way too loud</li>
                    <li>Hackathons are my adrenaline</li>
                  </ul>
                </div>

                <div className="mt-4">
                  <div className="font-cork font-semibold text-[20px] sm:text-[22px] text-[#13233a]">
                    When I&apos;m not in VS Code
                  </div>
                  <ul className="mt-1 space-y-0.5 pl-5 list-disc font-cork font-medium text-[15px] sm:text-[17px] leading-[31px] text-[#2b3a4e]">
                    <li>Music is on. Always.</li>
                    <li>Asking &ldquo;can we automate this?&rdquo;</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Vinyl Sleeve + Disc */}
            {isPinned('vinyl') && (
              <motion.div
                key="vinyl"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 0.8, y: 24, rotate: -10, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                whileDrag={{ scale: 1.04, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative flex flex-col items-center group cursor-grab active:cursor-grabbing select-none pt-2"
              >
                <PushPin color="yellow" onUnpin={() => handleUnpin('vinyl')} label="Veezha Veera Vinyl" />
                <div className="relative flex items-center w-[280px] sm:w-[310px] h-[200px]">
                  {/* Grooved Vinyl Disc peeking right with gentle spin */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
                    className="pointer-events-none absolute right-0 w-[184px] h-[184px] rounded-full shadow-[0_18px_28px_-14px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:translate-x-4 flex items-center justify-center"
                    style={{
                      backgroundImage:
                        'repeating-radial-gradient(circle at center, #c91224 0px, #c91224 28px, #161618 29px, #161618 33px, #242429 34px, #242429 37px)'
                    }}
                  >
                    <div className="w-3 h-3 rounded-full bg-[#fff1d9]" />
                  </motion.div>

                  {/* Official O.M Movie Poster Album Sleeve */}
                  <div className="relative z-10 w-[198px] h-[198px] rounded-[8px] overflow-hidden bg-[#120406] border border-white/15 shadow-[0_24px_32px_-18px_rgba(20,5,5,0.8)] flex flex-col justify-between p-3.5">
                    <img
                      src="/assets/veezha_veera_poster.jpg"
                      alt="Veezha Veera from O.M Movie Poster"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      draggable={false}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/25"
                    />

                    {/* Top Spotify Link Pill */}
                    <div className="relative z-10 flex items-center justify-between">
                      <a
                        href="https://open.spotify.com/track/2ch1SJBrQ4Q4j6kGDJfbPz"
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        aria-label="Listen to Veezha Veera from O.M on Spotify"
                        title="Open Veezha Veera on Spotify"
                        className="group/sp inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 hover:bg-[#1DB954] text-white border border-white/20 hover:border-[#1DB954] text-[10px] font-heading font-bold uppercase tracking-wider shadow-md backdrop-blur-sm transition-colors cursor-pointer"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-[#1DB954] group-hover/sp:text-white" aria-hidden="true">
                          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                        </svg>
                        <span>Spotify</span>
                        <ArrowUpRight className="w-3 h-3 opacity-80" />
                      </a>
                    </div>

                    {/* Song Name + Movie Info */}
                    <a
                      href="https://open.spotify.com/track/2ch1SJBrQ4Q4j6kGDJfbPz"
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                      className="relative z-10 block group/song cursor-pointer"
                    >
                      <div className="text-[9px] font-heading font-bold uppercase tracking-[0.16em] text-[#ffd454]">
                        On repeat
                      </div>
                      <div className="font-cork font-extrabold text-[20px] leading-tight text-white group-hover/song:text-[#1DB954] transition-colors">
                        Veezha Veera
                      </div>
                      <div className="font-cork font-semibold text-xs text-white/80">
                        From O.M
                      </div>
                    </a>
                  </div>
                </div>
                <a
                  href="https://open.spotify.com/track/2ch1SJBrQ4Q4j6kGDJfbPz"
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="mt-2 font-cork text-[20px] text-[#fff6e6] hover:text-[#1DB954] drop-shadow-[0_1px_3px_rgba(40,20,0,0.5)] transition-colors inline-flex items-center gap-1"
                >
                  <span>music is life</span>
                </a>
              </motion.div>
            )}

            {/* IndiGo Boarding Pass */}
            {isPinned('boarding_pass') && (
              <motion.div
                key="boarding_pass"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.92, rotate: 2.5 }}
                animate={{ opacity: 1, scale: 1, rotate: 2.5 }}
                exit={{ opacity: 0, scale: 0.8, y: 24, rotate: 10, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                whileDrag={{ scale: 1.03, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative w-full max-w-[465px] drop-shadow-[0_24px_22px_rgba(60,30,0,0.38)] cursor-grab active:cursor-grabbing select-none"
              >
                <PushPin color="red" onUnpin={() => handleUnpin('boarding_pass')} label="IndiGo Boarding Pass" />
                <div className="flex rounded-[16px] overflow-hidden">
                  {/* Main Ticket Left */}
                  <div className="flex-1 bg-white">
                    <div className="bg-[#010888] px-5 py-3 flex items-center justify-between text-white">
                      <span className="font-cork text-[26px] leading-none">Indigo</span>
                      <span className="font-cork font-bold text-[11px] tracking-[2px] uppercase opacity-90">
                        Boarding Pass
                      </span>
                    </div>

                    <div className="px-5 py-4 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-cork font-extrabold text-[34px] sm:text-[38px] leading-none text-[#13233a]">
                          IXM
                        </div>
                        <div className="font-cork font-medium text-xs sm:text-sm text-[#4b5d72] mt-1">
                          Madurai
                        </div>
                      </div>

                      {/* Dashed route + plane icon */}
                      <div className="flex-1 flex items-center justify-center relative px-2">
                        <div className="w-full border-t-2 border-dashed border-[#d71920]/70" />
                        <div className="absolute bg-white rounded-full p-1">
                          <img
                            src="/assets/figma/plane_icon.svg"
                            alt="Flight"
                            className="w-6 h-6"
                            draggable={false}
                          />
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-cork font-extrabold text-[34px] sm:text-[38px] leading-none text-[#13233a]">
                          HYD
                        </div>
                        <div className="font-cork font-medium text-xs sm:text-sm text-[#4b5d72] mt-1">
                          Hyderabad
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-4 pt-1 grid grid-cols-3 gap-2 border-t border-zinc-100">
                      <div>
                        <div className="font-cork font-semibold text-[10px] tracking-[1.5px] uppercase text-[#4b5d72]">
                          Passenger
                        </div>
                        <div className="font-cork font-bold text-sm text-[#13233a] truncate">
                          {profile.name}
                        </div>
                      </div>
                      <div>
                        <div className="font-cork font-semibold text-[10px] tracking-[1.5px] uppercase text-[#4b5d72]">
                          Seat
                        </div>
                        <div className="font-cork font-bold text-sm text-[#13233a]">
                          23A
                        </div>
                      </div>
                      <div>
                        <div className="font-cork font-semibold text-[10px] tracking-[1.5px] uppercase text-[#4b5d72]">
                          Home
                        </div>
                        <div className="font-cork font-bold text-sm text-[#13233a]">
                          Tamil Nadu
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ticket Stub Right */}
                  <div className="w-[74px] sm:w-[86px] bg-[#fbf4e8] border-l-2 border-dashed border-[#13233a]/20 flex flex-col items-center justify-between py-4 px-2">
                    <span
                      className="font-cork font-bold text-xs tracking-wider text-[#010888] whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      IXM ⇄ HYD
                    </span>

                    <div
                      className="w-12 h-8 opacity-85"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(90deg, #13233a 0px, #13233a 2px, transparent 2px, transparent 4.5px, #13233a 4.5px, #13233a 5.5px, transparent 5.5px, transparent 8.5px)'
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Column 3: Grid of Hackathon, Mentoring & Sticky Note */}
        <div className="md:col-span-12 lg:col-span-4 grid grid-cols-2 lg:grid-cols-2 gap-6 items-center justify-items-center">
          <AnimatePresence>
            {isPinned('photo_hackathon') && (
              <Polaroid
                key="photo_hackathon"
                src="/assets/uyir_hackathon_days_2025.jpg"
                caption="Hackathon Days"
                baseRotate={4}
                pinColor="red"
                className="w-[180px] sm:w-[196px]"
                imgClassName="object-[50%_58%]"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_hackathon')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_talk') && (
              <Polaroid
                key="photo_talk"
                src="/assets/vcet_placement_talk_presentation_2026.jpg"
                caption="Sharing what I know"
                baseRotate={-3}
                pinColor="purple"
                className="w-[180px] sm:w-[196px]"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_talk')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_trichy') && (
              <motion.figure
                key="photo_trichy"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.78, y: 24, rotate: -10, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{
                  scale: 1.04,
                  rotate: 0,
                  y: -4,
                  zIndex: 35,
                  transition: { type: 'spring', stiffness: 320, damping: 22 }
                }}
                whileDrag={{
                  scale: 1.06,
                  rotate: 0,
                  zIndex: 50,
                  cursor: 'grabbing'
                }}
                className="col-span-2 relative w-full max-w-[395px] bg-white p-2.5 pb-3 shadow-[0_28px_45px_-22px_rgba(60,30,0,0.55)] cursor-grab active:cursor-grabbing select-none"
              >
                <PushPin color="blue" onUnpin={() => handleUnpin('photo_trichy')} label="Trichy podium night" />
                <div className="grid grid-cols-2 gap-2 pointer-events-none">
                  <div className="aspect-[4/3.4] overflow-hidden bg-zinc-200 rounded-[2px]">
                    <img
                      src="/assets/trichy_podium_1.jpg"
                      alt="Trichy podium night presentation screen"
                      className="w-full h-full object-cover object-[42%_22%]"
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                  <div className="aspect-[4/3.4] overflow-hidden bg-zinc-200 rounded-[2px]">
                    <img
                      src="/assets/trichy_podium_2.jpg"
                      alt="Trichy podium night City Corporation pitch"
                      className="w-full h-full object-cover object-[45%_32%]"
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                </div>
                <figcaption className="pt-2.5 pb-0.5 text-center font-hand font-bold text-[19px] sm:text-[21px] leading-[1.1] text-[#2b3a4e]">
                  Trichy podium night
                </figcaption>
              </motion.figure>
            )}

            {/* Purple Sticky Note */}
            {isPinned('sticky_note') && (
              <motion.div
                key="sticky_note"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.9, rotate: -3.5 }}
                animate={{ opacity: 1, scale: 1, rotate: -3.5 }}
                exit={{ opacity: 0, scale: 0.78, y: 20, rotate: -12, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, scale: 1.04, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                whileDrag={{ scale: 1.06, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="col-span-2 relative bg-[#d9ccff] w-full max-w-[235px] p-5 rounded-tl-[4px] rounded-tr-[4px] rounded-bl-[4px] rounded-br-[20px] shadow-[0_22px_35px_-18px_rgba(60,30,0,0.55)] cursor-grab active:cursor-grabbing select-none"
              >
                {/* Translucent Masking Tape (click to unpin) */}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUnpin('sticky_note');
                  }}
                  aria-label="Unpin 40 Tabs Sticky Note"
                  title="Click tape to unpin sticky note"
                  className="group/tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-[92px] h-[26px] bg-white/60 hover:bg-white/85 shadow-xs -rotate-[3deg] cursor-pointer transition-colors flex items-center justify-center"
                >
                  <span className="opacity-0 group-hover/tape:opacity-100 text-[9px] font-heading font-bold uppercase tracking-wider text-[#13233a]">
                    Unpin
                  </span>
                </button>
                <div className="font-cork text-[26px] leading-[1.12] text-[#13233a]">
                  My brain has 40 tabs open.
                </div>
                <div className="mt-2 font-cork font-bold text-[12px] tracking-[1.5px] uppercase text-[#13233a]/65">
                  Builder.<br />Mostly curiosity.
                </div>
              </motion.div>
            )}

            {/* DevTools Console & Network Card */}
            {isPinned('devtools_card') && (
              <motion.div
                key="devtools_card"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                animate={{ opacity: 1, scale: 1, rotate: 2 }}
                exit={{ opacity: 0, scale: 0.78, y: 20, rotate: 10, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, scale: 1.03, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                whileDrag={{ scale: 1.05, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="col-span-2 relative w-full max-w-[395px] rounded-[12px] bg-[#1e1f22] border border-white/15 shadow-[0_24px_38px_-18px_rgba(10,12,20,0.8)] cursor-grab active:cursor-grabbing select-none overflow-visible mt-1"
              >
                <PushPin color="green" onUnpin={() => handleUnpin('devtools_card')} label="DevTools Console & Network" />

                {/* Chrome DevTools Tab Header */}
                <div className="flex items-center justify-between px-3 py-2 bg-[#282a2e] rounded-t-[11px] border-b border-white/10">
                  <div className="flex items-center gap-1 text-[10.5px] font-mono">
                    <span className="px-2 py-0.5 text-white/40 hidden sm:inline">Elements</span>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDevTab('console');
                      }}
                      className={`px-2 py-0.5 rounded-t border-b-2 transition-colors cursor-pointer ${
                        activeDevTab === 'console'
                          ? 'text-[#7cc4ff] border-[#7cc4ff] bg-white/[0.06] font-semibold'
                          : 'text-white/60 border-transparent hover:text-white'
                      }`}
                    >
                      Console
                    </button>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDevTab('network');
                      }}
                      className={`px-2 py-0.5 rounded-t border-b-2 transition-colors cursor-pointer ${
                        activeDevTab === 'network'
                          ? 'text-[#34d399] border-[#34d399] bg-white/[0.06] font-semibold'
                          : 'text-white/60 border-transparent hover:text-white'
                      }`}
                    >
                      Network
                    </button>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9.5px] font-mono text-emerald-400">
                    <Terminal className="w-3 h-3" />
                    <span>200 OK</span>
                  </span>
                </div>

                {/* DevTools Panel Content */}
                <div className="p-3.5 font-mono text-[11px] space-y-1.5 text-white/85">
                  {activeDevTab === 'console' ? (
                    <>
                      <div className="flex items-center gap-1.5 text-[#7cc4ff]">
                        <span className="opacity-60">&gt;</span>
                        <span>console.log(&quot;debugging IRL&quot;)</span>
                      </div>
                      <div className="pl-3 text-emerald-300/90 text-[10.5px]">
                        ← &quot;0 uncaught errors • inspecting packets&quot;
                      </div>
                      <div className="pt-1 flex items-center justify-between text-[10px] text-white/50 border-t border-white/[0.06]">
                        <span>XHR / Fetch • 3 calls clean</span>
                        <span className="text-[#ffd454]">12ms</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2 text-[10.5px]">
                        <span className="text-emerald-400 truncate">GET /api/coffee-refill</span>
                        <span className="text-emerald-300 shrink-0">200 • 14ms</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[10.5px]">
                        <span className="text-[#7cc4ff] truncate">POST /prod/ship-feature</span>
                        <span className="text-[#7cc4ff] shrink-0">201 • 42ms</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[10.5px] pt-0.5 border-t border-white/[0.06] text-white/55">
                        <span>WS /devtools-resident</span>
                        <span className="text-[#ffd454]">101 Active</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Handwritten Caption Footer */}
                <div className="px-3.5 py-2 bg-[#16171a] rounded-b-[11px] border-t border-white/[0.08] flex items-center justify-between">
                  <span className="font-cork font-bold text-[15px] text-[#ffd454]">
                    Lived in Console &amp; Network tab
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-white/45">
                    F12
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Bottom Right Hint */}
      <p className="relative z-10 mt-8 text-center lg:text-right font-hand text-[22px] sm:text-[25px] text-[#ffe4c9] drop-shadow-[0_1px_3px_rgba(40,20,0,0.4)]">
        When i am not coding i usually build something anyway : )
      </p>
    </motion.div>
  );
}
