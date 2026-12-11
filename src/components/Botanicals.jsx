import React, { useId } from 'react';

/**
 * Traditional Bengali Alpana vine & Kalka (paisley) corner filigree
 * used on stationery corners, the main folio frame, and keepsake cards.
 */
export function AlpanaCorner({ className = '' }) {
  return (
    <svg
      className={`botanical-draw ${className}`}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer scalloped alpana border */}
      <path
        className="draw-path"
        pathLength="1"
        d="M8 84 V28 C8 16, 16 8, 28 8 H84"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        className="draw-path draw-delay-1"
        pathLength="1"
        d="M15 76 V31 C15 21, 21 15, 31 15 H76"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      {/* Corner Kalka (Bengali paisley) */}
      <path
        className="draw-path draw-delay-1"
        pathLength="1"
        d="M26 26 C26 16, 40 16, 42 26 C44 35, 34 42, 26 42 C22 42, 20 38, 22 34 C24 30, 30 31, 30 35"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Swirling rice-paste fern tendrils */}
      <path
        className="draw-path draw-delay-2"
        pathLength="1"
        d="M46 15 C54 15, 58 22, 53 26 C49 29, 45 25, 48 21"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        className="draw-path draw-delay-2"
        pathLength="1"
        d="M15 46 C15 54, 22 58, 26 53 C29 49, 25 45, 21 48"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Rice-paste dots */}
      <circle cx="64" cy="14" r="1.5" fill="currentColor" />
      <circle cx="72" cy="14" r="1.2" fill="currentColor" />
      <circle cx="14" cy="64" r="1.5" fill="currentColor" />
      <circle cx="14" cy="72" r="1.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Centered Bengali Padma (Lotus) + Kalka divider between chapters
 */
export function BotanicalDividerIcon() {
  return (
    <svg
      width="132"
      height="34"
      viewBox="0 0 132 34"
      fill="none"
      aria-hidden="true"
    >
      {/* Left & right alpana scrolls */}
      <path
        d="M8 17 H42 M24 17 C28 11, 35 11, 38 17 C35 23, 28 23, 24 17 Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M90 17 H124 M94 17 C97 11, 104 11, 108 17 C104 23, 97 23, 94 17 Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Center Layered Padma (Lotus) */}
      <path
        d="M66 6 C61 12, 61 20, 66 25 C71 20, 71 12, 66 6 Z"
        fill="rgba(201, 100, 123, 0.16)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M66 25 C58 22, 54 15, 57 10 C61 13, 64 19, 66 25 Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M66 25 C74 22, 78 15, 75 10 C71 13, 68 19, 66 25 Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M66 25 C54 25, 49 20, 51 16 C56 17, 61 21, 66 25 Z"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      <path
        d="M66 25 C78 25, 83 20, 81 16 C76 17, 71 21, 66 25 Z"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      {/* Three auspicious rice-paste dots beneath */}
      <circle cx="61" cy="29" r="1.2" fill="currentColor" />
      <circle cx="66" cy="30" r="1.5" fill="currentColor" />
      <circle cx="71" cy="29" r="1.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Repeating horizontal Alpana border strip (for Header / Footer / Section headers)
 */
export function AlpanaBorderStrip({ className = '' }) {
  const patternId = useId();
  return (
    <svg
      className={className}
      width="100%"
      height="14"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="48"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 12 Q12 2 24 12 Q36 2 48 12"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="none"
          />
          <circle cx="12" cy="9" r="1.3" fill="currentColor" />
          <circle cx="36" cy="9" r="1.3" fill="currentColor" />
          <path
            d="M24 3 L26.5 6 L24 9 L21.5 6 Z"
            fill="currentColor"
            opacity="0.7"
          />
        </pattern>
      </defs>
      <rect width="100%" height="14" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Quiet editorial line icons for navigation & inline marks
 */
export function EnvelopeLineIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.35" />
      <path d="M3 5.5 L10 11 L17 5.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CameraLineIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 7.5 C3 6.67 3.67 6 4.5 6 H6.8 L8 4.2 H12 L13.2 6 H15.5 C16.33 6 17 6.67 17 7.5 V14.5 C17 15.33 16.33 16 15.5 16 H4.5 C3.67 16 3 15.33 3 14.5 V7.5 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="11" r="2.7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function HeartLineIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 16.2 C10 16.2 3.2 11.7 3.2 7.2 C3.2 5.1 4.8 3.6 6.8 3.6 C8.1 3.6 9.3 4.3 10 5.4 C10.7 4.3 11.9 3.6 13.2 3.6 C15.2 3.6 16.8 5.1 16.8 7.2 C16.8 11.7 10 16.2 10 16.2 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Kula-inspired Lotus Medallion with dangling Kalka drops
 * (Ideal for the Hero corner or Correspondence Room header)
 */
export function KulaLotusMedallion({ size = 84, className = '' }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.25)}
      viewBox="0 0 100 126"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Haldi-yellow sun disc with dotted alpana ring */}
      <circle
        cx="50"
        cy="44"
        r="34"
        fill="rgba(217, 164, 32, 0.16)"
        stroke="var(--alta-red, #9e2a2b)"
        strokeWidth="1.3"
      />
      <circle
        cx="50"
        cy="44"
        r="30"
        stroke="var(--alta-red, #9e2a2b)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Layered Padma (Pink Lotus) */}
      <path
        d="M50 18 C43 28, 43 44, 50 56 C57 44, 57 28, 50 18 Z"
        fill="rgba(201, 100, 123, 0.34)"
        stroke="var(--alta-red, #9e2a2b)"
        strokeWidth="1.25"
      />
      <path
        d="M50 56 C38 50, 34 36, 39 26 C45 32, 48 44, 50 56 Z"
        fill="rgba(201, 100, 123, 0.24)"
        stroke="var(--alta-red, #9e2a2b)"
        strokeWidth="1.2"
      />
      <path
        d="M50 56 C62 50, 66 36, 61 26 C55 32, 52 44, 50 56 Z"
        fill="rgba(201, 100, 123, 0.24)"
        stroke="var(--alta-red, #9e2a2b)"
        strokeWidth="1.2"
      />
      <path
        d="M50 56 C31 54, 25 44, 29 36 C36 39, 43 48, 50 56 Z"
        fill="rgba(201, 100, 123, 0.16)"
        stroke="var(--alta-red, #9e2a2b)"
        strokeWidth="1.15"
      />
      <path
        d="M50 56 C69 54, 75 44, 71 36 C64 39, 57 48, 50 56 Z"
        fill="rgba(201, 100, 123, 0.16)"
        stroke="var(--alta-red, #9e2a2b)"
        strokeWidth="1.15"
      />

      {/* Dangling Kalka (Paisley) strands like the painted Kula */}
      {[
        { x: 30, len: 18 },
        { x: 40, len: 26 },
        { x: 50, len: 32 },
        { x: 60, len: 26 },
        { x: 70, len: 18 },
      ].map((strand, i) => (
        <g key={i}>
          <line
            x1={strand.x}
            y1="77"
            x2={strand.x}
            y2={77 + strand.len}
            stroke="var(--haldi-gold, #d9a420)"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <path
            d={`M${strand.x} ${77 + strand.len} C${strand.x - 4} ${81 + strand.len}, ${strand.x - 3} ${87 + strand.len}, ${strand.x + 1} ${87 + strand.len} C${strand.x + 4} ${87 + strand.len}, ${strand.x + 4} ${82 + strand.len}, ${strand.x} ${77 + strand.len} Z`}
            fill="rgba(201, 100, 123, 0.25)"
            stroke="var(--alta-red, #9e2a2b)"
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Lotus Wax Seal Icon (used on the "For Boka" envelope & Photo Booth)
 */
export function LotusSealIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 6 C12.5 11, 12.5 18, 16 23 C19.5 18, 19.5 11, 16 6 Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M16 23 C10 20.5, 8 14.5, 10.5 10.5 C13.5 13, 15 18, 16 23 Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M16 23 C22 20.5, 24 14.5, 21.5 10.5 C18.5 13, 17 18, 16 23 Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M7 24.5 Q16 27.5 25 24.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroBotanicalStem({ className = '' }) {
  return <KulaLotusMedallion size={92} className={className} />;
}

export function FyodorMidoriCameo({ size = 56 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 84 60"
      fill="none"
      aria-hidden="true"
    >
      {/* Left raccoon (Fyodor) */}
      <circle cx="27" cy="34" r="16" stroke="currentColor" strokeWidth="1.4" />
      <path d="M15 22 L13 11 L23 18" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M39 22 L41 11 L31 18" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <ellipse cx="21" cy="33" rx="4.2" ry="3" fill="currentColor" opacity="0.22" />
      <ellipse cx="33" cy="33" rx="4.2" ry="3" fill="currentColor" opacity="0.22" />
      <circle cx="21" cy="33" r="1.4" fill="currentColor" />
      <circle cx="33" cy="33" r="1.4" fill="currentColor" />
      <circle cx="27" cy="38" r="1.6" fill="currentColor" />

      {/* Right raccoon (Midori) */}
      <circle cx="57" cy="34" r="16" stroke="currentColor" strokeWidth="1.4" />
      <path d="M45 22 L43 11 L53 18" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M69 22 L71 11 L61 18" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <ellipse cx="51" cy="33" rx="4.2" ry="3" fill="currentColor" opacity="0.22" />
      <ellipse cx="63" cy="33" rx="4.2" ry="3" fill="currentColor" opacity="0.22" />
      <circle cx="51" cy="33" r="1.4" fill="currentColor" />
      <circle cx="63" cy="33" r="1.4" fill="currentColor" />
      <circle cx="57" cy="38" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function BotanicalMotif({ type = 'lily', size = 22 }) {
  if (type === 'lotus' || type === 'lily') {
    return <LotusSealIcon size={size} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M12 2 V5 M12 19 V22 M2 12 H5 M19 12 H22 M5 5 L7.2 7.2 M16.8 16.8 L19 19 M19 5 L16.8 7.2 M7.2 16.8 L5 19"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
