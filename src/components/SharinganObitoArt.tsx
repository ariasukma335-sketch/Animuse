import {useId} from 'react';

interface SharinganObitoArtProps {
  mode?: 'banner' | 'thumb' | 'comment';
  paused?: boolean;
  className?: string;
}

/**
 * Pure vector Obito / Kakashi Mangekyou Sharingan (Kamui) artwork.
 * Zero AI images — crisp at every resolution with smooth continuous rotation.
 */
export function SharinganObitoArt({
  mode = 'banner',
  paused = false,
  className = '',
}: SharinganObitoArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arcGradId = `kamui-arc-${uid}`;
  const irisGradId = `obito-iris-${uid}`;
  const depthGradId = `obito-depth-${uid}`;
  const pausedClass = paused ? 'anime-banner-paused' : '';
  const eyeSizeClass =
    mode === 'banner'
      ? 'h-40 w-40 sm:h-48 sm:w-48'
      : mode === 'comment'
        ? 'h-24 w-24 opacity-65'
        : 'h-16 w-16 sm:h-20 sm:w-20';

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_46%,#4a070d_0%,#190306_52%,#050204_100%)] ${className}`}
    >
      {/* Subtle pulsing crimson chakra aura behind the eye */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
          mode === 'banner' ? 'pb-4' : ''
        }`}
      >
        <div
          className={`rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.52)_0%,rgba(153,27,27,0.22)_42%,rgba(0,0,0,0)_74%)] sharingan-glow-pulse ${pausedClass} ${
            mode === 'banner'
              ? 'h-72 w-72 sm:h-96 sm:w-96'
              : mode === 'comment'
                ? 'h-40 w-40'
                : 'h-32 w-32'
          }`}
        />
      </div>

      {/* Kamui counter-rotating dimensional swirl rings */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
          mode === 'banner' ? 'pb-4' : ''
        }`}
      >
        <svg
          viewBox="0 0 240 240"
          className={`kamui-vortex-spin ${pausedClass} ${
            mode === 'banner'
              ? 'h-64 w-64 sm:h-80 sm:w-80 opacity-45'
              : mode === 'comment'
                ? 'h-36 w-36 opacity-35'
                : 'h-28 w-28 opacity-40'
          }`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={arcGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#7f1d1d" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="120"
            cy="120"
            r="108"
            fill="none"
            stroke={`url(#${arcGradId})`}
            strokeWidth="2.5"
            strokeDasharray="90 55 45 60"
            strokeLinecap="round"
          />
          <circle
            cx="120"
            cy="120"
            r="92"
            fill="none"
            stroke="#dc2626"
            strokeOpacity="0.28"
            strokeWidth="1.8"
            strokeDasharray="65 80"
            strokeLinecap="round"
          />
          <circle
            cx="120"
            cy="120"
            r="76"
            fill="none"
            stroke="#991b1b"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="40 50 70 40"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main Spinning Mangekyou Sharingan — Obito / Kakashi 3-blade Kamui pattern */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${
          mode === 'banner' ? 'pb-4' : ''
        } ${mode === 'comment' ? 'justify-end pr-5' : ''}`}
      >
        <div
          className={`relative flex items-center justify-center rounded-full shadow-[0_0_38px_rgba(220,38,38,0.68),0_0_80px_rgba(127,29,29,0.5)] ${eyeSizeClass}`}
        >
          <svg
            viewBox="0 0 200 200"
            className={`h-full w-full sharingan-spin ${pausedClass}`}
            aria-label="Mangekyou Sharingan Obito berputar"
          >
            <defs>
              <radialGradient id={irisGradId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#991b1b" />
                <stop offset="46%" stopColor="#dc2626" />
                <stop offset="76%" stopColor="#b91c1c" />
                <stop offset="93%" stopColor="#5e070a" />
                <stop offset="100%" stopColor="#140203" />
              </radialGradient>
              <radialGradient id={depthGradId} cx="50%" cy="50%" r="52%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="70%" stopColor="#000000" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.65" />
              </radialGradient>
            </defs>

            {/* Outer crimson iris with thick black limbal border */}
            <circle cx="100" cy="100" r="95" fill={`url(#${irisGradId})`} stroke="#050505" strokeWidth="8" />

            {/* Subtle inner shadow ring for depth */}
            <circle cx="100" cy="100" r="89" fill={`url(#${depthGradId})`} />

            {/* Faint crimson inner detail ring */}
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="none"
              stroke="#3b0408"
              strokeOpacity="0.45"
              strokeWidth="1.8"
            />

            {/* Accurate 3-Blade Curved Obito Mangekyou Sharingan (Kamui Pinwheel) */}
            <g fill="#08080a">
              {[0, 120, 240].map((angle) => (
                <path
                  key={angle}
                  transform={`rotate(${angle} 100 100)`}
                  d="
                    M 100 12
                    C 117 20, 124 44, 118 68
                    C 127 72, 134 80, 136 92
                    C 125 89, 115 86, 108 90
                    C 103 82, 101 68, 104 54
                    C 107 40, 105 25, 100 12
                    Z
                  "
                />
              ))}

              {/* Thicker sweeping inner scythe connectors tying all 3 blades to the pupil ring */}
              {[0, 120, 240].map((angle) => (
                <path
                  key={`c-${angle}`}
                  transform={`rotate(${angle} 100 100)`}
                  d="
                    M 99 13
                    C 64 25, 48 61, 61 95
                    C 67 110, 79 120, 92 122
                    L 94 106
                    C 84 103, 76 95, 74 84
                    C 70 61, 80 39, 99 24
                    Z
                  "
                />
              ))}

              {/* Central black ring of Obito's Mangekyou Sharingan */}
              <circle cx="100" cy="100" r="24" />
            </g>

            {/* Crimson center pupil dot */}
            <circle cx="100" cy="100" r="10.5" fill="#dc2626" />
            <circle cx="100" cy="100" r="5" fill="#ef4444" fillOpacity="0.55" />
          </svg>

          {/* Fixed glossy anime eye reflection highlight */}
          <div className="pointer-events-none absolute left-[22%] top-[18%] h-[12%] w-[18%] -rotate-25 rounded-full bg-white/35 blur-[1.5px]" />
          <div className="pointer-events-none absolute right-[23%] bottom-[21%] h-[6%] w-[9%] rounded-full bg-rose-200/20 blur-[1px]" />
        </div>
      </div>

      {/* Subtle corner vignette for depth & legibility */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_36%,rgba(5,2,4,0.72)_100%)]" />
    </div>
  );
}
