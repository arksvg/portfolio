import React from 'react';

export default function RotatingCircleBadge({ className = '' }) {
  return (
    <div
      className={`relative w-[132px] h-[132px] opacity-75 dark:opacity-65 pointer-events-none select-none text-zinc-700 dark:text-white ${className}`}
    >
      <svg viewBox="0 0 180 180" className="w-full h-full animate-spin-slow overflow-visible" aria-hidden="true">
        <defs>
          <path
            id="circleBadgePath"
            d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="11.2"
          fontWeight="600"
          letterSpacing="2.35"
          className="font-heading uppercase"
        >
          <textPath href="#circleBadgePath" startOffset="0%" textLength="402">
            • FULLSTACK • CLOUD • AI &amp; VISION • UI/UX •
          </textPath>
        </text>
      </svg>
    </div>
  );
}
