import React from 'react';

export default function RotatingCircleBadge({ className = '' }) {
  return (
    <div className={`relative w-[132px] h-[132px] opacity-75 dark:opacity-60 pointer-events-none select-none text-zinc-700 dark:text-white ${className}`}>
      <svg viewBox="0 0 140 140" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id="circleBadgePath"
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-heading uppercase"
        >
          <textPath href="#circleBadgePath" startOffset="0%">
            FULLSTACK • CLOUD ENGINEER • AI •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[#d91428] dark:text-[#ffd454] text-sm">
        ✦
      </div>
    </div>
  );
}
