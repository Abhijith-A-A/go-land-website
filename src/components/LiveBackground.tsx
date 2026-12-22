import { useEffect, useState } from 'react';

const MOTES = [
  { left: '8%', size: 6, dur: '14s', delay: '0s', opacity: 0.35 },
  { left: '19%', size: 4, dur: '18s', delay: '-4s', opacity: 0.28 },
  { left: '33%', size: 7, dur: '16s', delay: '-9s', opacity: 0.32 },
  { left: '47%', size: 5, dur: '20s', delay: '-2s', opacity: 0.24 },
  { left: '61%', size: 6, dur: '15s', delay: '-7s', opacity: 0.36 },
  { left: '74%', size: 4, dur: '19s', delay: '-11s', opacity: 0.28 },
  { left: '86%', size: 7, dur: '17s', delay: '-5s', opacity: 0.3 },
  { left: '94%', size: 5, dur: '21s', delay: '-13s', opacity: 0.26 },
];

export function LiveBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const hillFarY = Math.min(scrollY * 0.08, 90);
  const hillNearY = Math.min(scrollY * 0.16, 140);
  const sunY = Math.min(scrollY * 0.12, 110);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Drifting golden-hour warm glow orbs */}
      <div
        className="live-orb-a absolute -top-24 -start-24 h-80 w-80 rounded-full bg-[#D9A441]/20 blur-3xl"
        style={{ transform: `translate3d(0, ${sunY}px, 0)` }}
      />
      <div
        className="live-orb-b absolute top-[38%] -end-28 h-96 w-96 rounded-full bg-[#C86D2D]/16 blur-3xl"
      />
      <div
        className="live-orb-c absolute bottom-10 start-[18%] h-72 w-72 rounded-full bg-[#2E4D36]/14 blur-3xl"
      />

      {/* Rising golden dust / firelight motes across the entire viewport */}
      {MOTES.map((m, i) => (
        <span
          key={i}
          className="live-mote absolute bottom-[-24px] rounded-full bg-[#D9A441]"
          style={{
            left: m.left,
            width: `${m.size}px`,
            height: `${m.size}px`,
            opacity: m.opacity,
            animationDuration: m.dur,
            animationDelay: m.delay,
          }}
        />
      ))}

      {/* Scroll-linked parallax Golan hills pinned to bottom horizon */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 h-32 sm:h-44 w-full opacity-[0.14]"
        style={{ transform: `translate3d(0, ${hillFarY * 0.25}px, 0)` }}
      >
        <path
          d="M0 130C220 55 420 155 680 105C940 55 1160 140 1440 80V220H0V130Z"
          fill="#2E4D36"
        />
      </svg>
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 h-24 sm:h-32 w-full opacity-[0.10]"
        style={{ transform: `translate3d(0, ${hillNearY * 0.2}px, 0)` }}
      >
        <path
          d="M0 100C280 150 560 40 840 110C1120 175 1280 70 1440 95V180H0V100Z"
          fill="#5A3D28"
        />
      </svg>
    </div>
  );
}
