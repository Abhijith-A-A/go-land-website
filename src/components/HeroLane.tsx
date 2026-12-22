import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface HeroLaneProps {
  lang: 'en' | 'he';
}

export function HeroLane({ lang }: HeroLaneProps) {
  const [rollKey, setRollKey] = useState(0);

  return (
    <div
      className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#3E2B1E] via-[#6D4728] to-[#241B14] border border-[#D9A441]/30 shadow-lg"
    >
      <svg
        key={rollKey}
        viewBox="0 0 640 320"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={
          lang === 'en'
            ? 'Animated illustration of golden-hour Golan hills and a bowling ball rolling toward pins'
            : 'איור מונפש של הרי הגולן בשעת שקיעה וכדור באולינג מתגלגל לעבר הפינים'
        }
      >
        <defs>
          <linearGradient id="skyGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E2219" />
            <stop offset="55%" stopColor="#8E5426" />
            <stop offset="100%" stopColor="#D9A441" />
          </linearGradient>
          <linearGradient id="woodLane" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C5230" />
            <stop offset="100%" stopColor="#C8935B" />
          </linearGradient>
        </defs>

        {/* Golden hour sky */}
        <rect width="640" height="190" fill="url(#skyGold)" />
        {/* Warm sun */}
        <circle cx="480" cy="96" r="46" fill="#F5CB6E" opacity="0.9" />
        <circle cx="480" cy="96" r="70" fill="#F5CB6E" opacity="0.22" />

        {/* Golan hills */}
        <path
          d="M0 156C95 110 185 118 280 148C380 176 475 104 640 132V200H0V156Z"
          fill="#2E4D36"
          opacity="0.82"
        />
        <path
          d="M0 176C120 138 250 182 370 154C475 130 560 152 640 142V200H0V176Z"
          fill="#1F3325"
        />

        {/* Lodge bowling lane perspective */}
        <polygon points="0,200 640,200 640,320 0,320" fill="#1F1B17" />
        <polygon points="10,278 555,212 585,244 25,318" fill="url(#woodLane)" opacity="0.95" />
        {/* Subtle lane arrows */}
        <polygon points="210,264 226,262 216,256" fill="#5A3D28" opacity="0.5" />
        <polygon points="245,259 261,257 251,251" fill="#5A3D28" opacity="0.5" />
        <polygon points="280,254 296,252 286,246" fill="#5A3D28" opacity="0.5" />

        {/* Pins cluster */}
        <g transform="translate(520, 178)">
          <g className="hero-pin-l">
            <rect x="-12" y="18" width="9" height="24" rx="4.5" fill="#F7F1E5" />
            <rect x="-12" y="23" width="9" height="3" fill="#C86D2D" />
          </g>
          <g className="hero-pin-c">
            <rect x="0" y="12" width="10" height="28" rx="5" fill="#F7F1E5" />
            <rect x="0" y="18" width="10" height="3.5" fill="#C86D2D" />
          </g>
          <g className="hero-pin-r">
            <rect x="14" y="20" width="9" height="24" rx="4.5" fill="#F7F1E5" />
            <rect x="14" y="25" width="9" height="3" fill="#C86D2D" />
          </g>
        </g>

        {/* Rolling bowling ball */}
        <g className="hero-ball" transform="translate(260, 232)">
          <circle cx="0" cy="0" r="24" fill="#1F1B17" stroke="#D9A441" strokeWidth="2" />
          <circle cx="-6" cy="-7" r="2.6" fill="#F7F1E5" opacity="0.7" />
          <circle cx="3" cy="-8" r="2.6" fill="#F7F1E5" opacity="0.7" />
          <circle cx="-1" cy="-1" r="2.6" fill="#F7F1E5" opacity="0.7" />
        </g>

        {/* Label pill inside illustration */}
        <g transform="translate(24, 24)">
          <rect width="196" height="30" rx="15" fill="#1F1B17" opacity="0.72" />
          <text
            x="14"
            y="20"
            fill="#F7F1E5"
            fontSize="12"
            fontWeight="600"
            fontFamily="Rubik, sans-serif"
          >
            {lang === 'en' ? 'Interactive Lane • No Video' : 'מסלול אינטראקטיבי • ללא וידאו'}
          </text>
        </g>
      </svg>

      <button
        type="button"
        onClick={() => setRollKey((k) => k + 1)}
        className="pressable absolute bottom-3 end-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1F1B17]/85 px-3.5 py-2 text-xs font-semibold text-[#F7F1E5] border border-[#D9A441]/50 hover:bg-[#1F1B17]"
        aria-label={lang === 'en' ? 'Replay bowling roll animation' : 'הפעל שוב את אנימציית הבאולינג'}
      >
        <RotateCcw className="h-3.5 w-3.5 text-[#D9A441]" />
        {lang === 'en' ? 'Roll again' : 'גלגל שוב'}
      </button>
    </div>
  );
}
