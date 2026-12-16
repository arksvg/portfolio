import React, { useState, useEffect } from 'react';
import { MapPin, Clock, ExternalLink } from 'lucide-react';

export default function MapWidget({ item }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <a
      href={item.href || "https://www.google.com/maps/@9.8399616,78.4832344,13z"}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block w-full h-[220px] rounded-2xl overflow-hidden glass-surface"
    >
      {/* Topographic Map Canvas */}
      <div className="absolute inset-0 bg-[#fff5f6] dark:bg-[#0d0506] overflow-hidden transition-colors">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e6192e_1px,transparent_1px)] [background-size:18px_18px]" />

        <svg className="absolute inset-0 w-full h-full opacity-40 stroke-[#e6192e]/45 dark:stroke-[#e6192e]/50" xmlns="http://www.w3.org/2000/svg">
          <circle cx="70%" cy="50%" r="40" fill="none" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="70%" cy="50%" r="85" fill="none" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="70%" cy="50%" r="135" fill="none" strokeWidth="1" strokeDasharray="5 5" />
          <path d="M 0 100 Q 150 40 400 120 T 800 60" fill="none" strokeWidth="1" />
          <path d="M 0 160 Q 200 100 450 180 T 800 120" fill="none" strokeWidth="1" />
        </svg>

        {/* Crimson Location Marker */}
        <div className="absolute right-[28%] top-[48%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <div className="absolute w-11 h-11 rounded-full bg-[#e6192e]/30 animate-radar-ring" />
          <div className="relative z-10 w-4 h-4 rounded-full bg-white dark:bg-[#0a0404] flex items-center justify-center border-2 border-[#e6192e]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#e6192e] dark:bg-[#ffd454]" />
          </div>
        </div>
      </div>

      {/* Frosted Glass HUD Chips */}
      <div className="absolute inset-0 p-4 flex flex-col justify-between z-20 pointer-events-none">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass-chip bg-white/85 dark:bg-black/65 text-zinc-900 dark:text-zinc-100 text-xs font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#e6192e]" strokeWidth={1.75} />
            <span>Sivaganga, Tamil Nadu</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass-chip bg-white/85 dark:bg-black/65 text-zinc-700 dark:text-zinc-200 text-xs font-medium tabular-nums">
            <Clock className="w-3 h-3 text-[#d91428] dark:text-[#ffd454]" strokeWidth={1.75} />
            <span>{time ? `${time} IST` : 'IST'}</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="px-2.5 py-1 rounded-lg glass-chip bg-white/85 dark:bg-black/65 text-zinc-600 dark:text-zinc-400 text-[11px] font-medium tabular-nums">
            9.84° N, 78.48° E · UTC+5:30
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg glass-chip bg-white/90 dark:bg-black/80 group-hover:bg-[#e6192e] text-zinc-800 dark:text-zinc-200 group-hover:text-white text-xs font-medium group-hover:border-[#e6192e] transition-colors">
            <span>Open Map</span>
            <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
          </div>
        </div>
      </div>
    </a>
  );
}
