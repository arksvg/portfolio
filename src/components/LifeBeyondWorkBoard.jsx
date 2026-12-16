import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/resume';
import { staggerContainer, staggerItem, EASE_OUT } from './Motion';

function PushPin({ color = 'red' }) {
  const gradients = {
    red: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(228,64,42,1) 25%, rgba(148,42,27,1) 100%)',
    blue: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(42,123,209,1) 25%, rgba(27,80,136,1) 100%)',
    purple: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(123,92,214,1) 25%, rgba(80,60,139,1) 100%)',
    green: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(46,158,107,1) 25%, rgba(30,103,70,1) 100%)',
    yellow: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(242,183,5,1) 25%, rgba(157,119,3,1) 100%)'
  };

  return (
    <span
      aria-hidden="true"
      className="absolute -top-3 left-1/2 -translate-x-1/2 w-[22px] h-[22px] rounded-full shadow-[3px_6px_6px_rgba(40,20,0,0.45)] z-20"
      style={{ backgroundImage: gradients[color] || gradients.red }}
    />
  );
}

function Polaroid({ src, caption, baseRotate = 0, pinColor, className = '' }) {
  return (
    <motion.figure
      variants={staggerItem}
      initial={{ rotate: baseRotate }}
      whileInView={{ opacity: 1, y: 0, rotate: baseRotate }}
      whileHover={{
        scale: 1.06,
        rotate: 0,
        y: -4,
        zIndex: 30,
        transition: { type: 'spring', stiffness: 320, damping: 22 }
      }}
      viewport={{ once: true, amount: 0.15 }}
      className={`relative bg-white p-2.5 pb-3 shadow-[0_28px_45px_-22px_rgba(60,30,0,0.55)] cursor-pointer ${className}`}
    >
      <PushPin color={pinColor} />
      <div className="w-full aspect-[5/5.5] overflow-hidden bg-zinc-200">
        <img
          src={src}
          alt={caption}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>
      <figcaption className="pt-2.5 pb-1 text-center font-hand font-bold text-[19px] sm:text-[21px] leading-[1.1] text-[#2b3a4e]">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

export default function LifeBeyondWorkBoard() {
  return (
    <motion.div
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

      {/* Responsive Collage Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8 items-start"
      >
        {/* Column 1: Big Polaroid + Car/Talk Polaroids */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-8 items-center">
          <Polaroid
            src="/assets/profile_photo.jpg"
            caption="me, probably mid-laugh"
            baseRotate={-4}
            pinColor="red"
            className="w-[220px] sm:w-[240px]"
          />

          <Polaroid
            src="/assets/feed_4.jpg"
            caption="Back to college stage"
            baseRotate={3}
            pinColor="yellow"
            className="w-[205px] sm:w-[220px]"
          />
        </div>

        {/* Column 2: Ruled Paper Notepad + Vinyl Record + Boarding Pass */}
        <div className="md:col-span-8 lg:col-span-5 flex flex-col gap-8 items-center">
          {/* Lined Notepad Paper */}
          <motion.div
            variants={staggerItem}
            initial={{ rotate: 1.5 }}
            whileHover={{ rotate: 0, y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
            className="relative ruled-paper w-full max-w-[460px] rounded-xs px-8 sm:px-11 py-7 shadow-[0_28px_40px_-22px_rgba(60,30,0,0.6)]"
          >
            <PushPin color="blue" />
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

          {/* Vinyl Sleeve + Disc */}
          <motion.div
            variants={staggerItem}
            initial={{ rotate: -3 }}
            whileHover={{ rotate: 0, y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
            className="relative flex flex-col items-center group cursor-pointer"
          >
            <div className="relative flex items-center w-[280px] sm:w-[310px] h-[200px]">
              {/* Grooved Vinyl Disc peeking right with gentle spin */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
                className="absolute right-0 w-[184px] h-[184px] rounded-full shadow-[0_18px_28px_-14px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:translate-x-4 flex items-center justify-center"
                style={{
                  backgroundImage:
                    'repeating-radial-gradient(circle at center, #fc5c7d 0px, #fc5c7d 28px, #1a1a1d 29px, #1a1a1d 33px, #26262b 34px, #26262b 37px)'
                }}
              >
                <div className="w-3 h-3 rounded-full bg-[#fff1d9]" />
              </motion.div>

              {/* Gradient Sleeve */}
              <div
                className="relative z-10 w-[198px] h-[198px] rounded-[8px] p-5 flex flex-col justify-between shadow-[0_24px_32px_-18px_rgba(60,30,0,0.65)]"
                style={{
                  backgroundImage:
                    'linear-gradient(145deg, rgb(250, 45, 72) 0%, rgb(252, 92, 125) 55%, rgb(169, 61, 242) 100%)'
                }}
              >
                <img
                  src="/assets/figma/apple_music_icon.svg"
                  alt="Music"
                  className="w-10 h-10"
                />
                <div>
                  <div className="font-cork font-extrabold text-[24px] leading-tight text-white">
                    On repeat
                  </div>
                  <div className="font-cork font-semibold text-sm text-white/85">
                    Coding &amp; Chill
                  </div>
                </div>
              </div>
            </div>
            <span className="mt-2 font-cork text-[20px] text-[#fff6e6] drop-shadow-[0_1px_3px_rgba(40,20,0,0.5)]">
              music is life
            </span>
          </motion.div>

          {/* IndiGo Boarding Pass */}
          <motion.div
            variants={staggerItem}
            initial={{ rotate: 2.5 }}
            whileHover={{ rotate: 0, y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
            className="relative w-full max-w-[465px] drop-shadow-[0_24px_22px_rgba(60,30,0,0.38)]"
          >
            <PushPin color="red" />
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
        </div>

        {/* Column 3: Grid of Hackathon, Mentoring & Sticky Note */}
        <div className="md:col-span-12 lg:col-span-4 grid grid-cols-2 lg:grid-cols-2 gap-6 items-center justify-items-center">
          <Polaroid
            src="/assets/mobai_hackathon_2026.jpg"
            caption="Hackathon nights"
            baseRotate={4}
            pinColor="red"
            className="w-[180px] sm:w-[196px]"
          />

          <Polaroid
            src="/assets/vcet_placement_talk_presentation_2026.jpg"
            caption="Sharing what I know"
            baseRotate={-3}
            pinColor="purple"
            className="w-[180px] sm:w-[196px]"
          />

          <Polaroid
            src="/assets/sih_jury_evaluator_2026.jpg"
            caption="SIH jury duty"
            baseRotate={4}
            pinColor="green"
            className="w-[180px] sm:w-[196px]"
          />

          <Polaroid
            src="/assets/youth_action_hackathon_2026.jpg"
            caption="Trichy podium night"
            baseRotate={-3}
            pinColor="blue"
            className="w-[180px] sm:w-[196px]"
          />

          {/* Purple Sticky Note */}
          <motion.div
            variants={staggerItem}
            initial={{ rotate: -3.5 }}
            whileHover={{ rotate: 0, scale: 1.04, y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            className="col-span-2 relative bg-[#d9ccff] w-full max-w-[235px] p-5 rounded-tl-[4px] rounded-tr-[4px] rounded-bl-[4px] rounded-br-[20px] shadow-[0_22px_35px_-18px_rgba(60,30,0,0.55)] mt-2 cursor-pointer"
          >
            {/* Translucent Masking Tape */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-[92px] h-[26px] bg-white/55 shadow-xs -rotate-[3deg]"
            />
            <div className="font-cork text-[26px] leading-[1.12] text-[#13233a]">
              My brain has 40 tabs open.
            </div>
            <div className="mt-2 font-cork font-bold text-[12px] tracking-[1.5px] uppercase text-[#13233a]/65">
              Builder.<br />Mostly curiosity.
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Right Hint */}
      <p className="relative z-10 mt-8 text-center lg:text-right font-hand text-[22px] sm:text-[25px] text-[#ffe4c9] drop-shadow-[0_1px_3px_rgba(40,20,0,0.4)]">
        When i am not coding i usually build something anyway : )
      </p>
    </motion.div>
  );
}
