import React from 'react';

export function AlpanaCorner({ className = '' }) {
  return (
    <svg
      className={`botanical-draw ${className}`}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="draw-path"
        d="M8 86 C8 42, 42 8, 86 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        className="draw-path draw-delay-1"
        d="M16 66 C22 38, 38 22, 66 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
        strokeLinecap="round"
      />
      <path
        className="draw-path draw-delay-2"
        d="M20 20 C26 14, 34 15, 36 22 C29 24, 24 27, 20 20 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="17" cy="17" r="2.1" fill="currentColor" />
      <circle cx="40" cy="14" r="1.4" fill="currentColor" />
      <circle cx="14" cy="40" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function BotanicalDividerIcon() {
  return (
    <svg
      className="botanical-draw"
      width="74"
      height="24"
      viewBox="0 0 74 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="draw-path"
        d="M4 12 H22 M52 12 H70"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 3"
        strokeLinecap="round"
      />
      <path
        className="draw-path draw-delay-1"
        d="M23 12 C29 12, 32 5, 37 5 C42 5, 45 12, 51 12 C45 12, 42 19, 37 19 C32 19, 29 12, 23 12 Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <circle cx="37" cy="12" r="2.2" fill="currentColor" />
      <circle cx="16" cy="12" r="1.3" fill="currentColor" />
      <circle cx="58" cy="12" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function HeroBotanicalStem({ className = '' }) {
  return (
    <svg
      className={`botanical-draw ${className}`}
      viewBox="0 0 180 220"
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate stem and leaves */}
      <path
        className="draw-path"
        d="M36 205 C42 152, 62 110, 96 58"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        className="draw-path draw-delay-1"
        d="M52 156 C32 146, 22 130, 26 116 C40 120, 48 134, 52 156 Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        className="draw-path draw-delay-1"
        d="M68 122 C88 118, 102 104, 102 90 C88 92, 76 104, 68 122 Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      {/* Lily of the valley bells */}
      <path
        className="draw-path draw-delay-2"
        d="M96 58 C114 50, 128 52, 138 64"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        className="draw-path draw-delay-2"
        d="M112 52 C110 60, 106 64, 114 66 C120 64, 117 58, 112 52 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        className="draw-path draw-delay-2"
        d="M134 62 C131 70, 128 74, 136 76 C142 74, 139 68, 134 62 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Dashed archival annotation curve */}
      <path
        className="draw-path draw-delay-2"
        d="M116 146 C142 138, 160 112, 162 84"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      <circle cx="162" cy="84" r="2" fill="currentColor" />
    </svg>
  );
}

export function LotusSealIcon({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
      <path
        d="M20 9 C23.5 14, 23.5 21, 20 27 C16.5 21, 16.5 14, 20 9 Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M20 27 C13.5 24, 10 18.5, 11.5 13 C15 15, 18 19.5, 20 27 Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M20 27 C26.5 24, 30 18.5, 28.5 13 C25 15, 22 19.5, 20 27 Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M11 30.5 C16 29, 24 29, 29 30.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function FyodorMidoriCameo({ className = '', size = 58 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.72}
      viewBox="0 0 92 66"
      fill="none"
      aria-hidden="true"
    >
      {/* Fyodor (left plush) */}
      <g className="specimen-bob-left">
        <circle cx="20" cy="18" r="5" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="36" cy="18" r="5" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="28" cy="34" rx="15" ry="14" stroke="currentColor" strokeWidth="1.25" fill="#E4EBE2" />
        <circle cx="21.5" cy="22" r="1.6" fill="currentColor" />
        <circle cx="34.5" cy="22" r="1.6" fill="currentColor" />
        <path d="M23 33 Q28 37 33 33" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M26 11 L28 6 L30 11" stroke="currentColor" strokeWidth="1" />
      </g>
      {/* Midori (right plush) */}
      <g className="specimen-bob-right">
        <circle cx="56" cy="20" r="4.8" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="72" cy="20" r="4.8" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="64" cy="36" rx="14.5" ry="13.5" stroke="currentColor" strokeWidth="1.25" fill="#F2E2E0" />
        <circle cx="57.5" cy="24" r="1.6" fill="currentColor" />
        <circle cx="70.5" cy="24" r="1.6" fill="currentColor" />
        <path d="M59 35 Q64 39 69 35" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M62 13 L64 8 L66 13" stroke="currentColor" strokeWidth="1" />
      </g>
      <path d="M10 56 H82" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" />
    </svg>
  );
}

export function BotanicalMotif({ type = 'sunflower', size = 28, className = '' }) {
  switch (type) {
    case 'lotus':
      return (
        <svg className={`botanical-draw ${className}`} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path className="draw-path" d="M16 5 C19 10, 19 16, 16 22 C13 16, 13 10, 16 5 Z" stroke="currentColor" strokeWidth="1.2" />
          <path className="draw-path draw-delay-1" d="M16 22 C10 19, 7 14, 8 9 C11 11, 14 15, 16 22 Z" stroke="currentColor" strokeWidth="1.2" />
          <path className="draw-path draw-delay-1" d="M16 22 C22 19, 25 14, 24 9 C21 11, 18 15, 16 22 Z" stroke="currentColor" strokeWidth="1.2" />
          <path className="draw-path draw-delay-2" d="M7 25 C12 24, 20 24, 25 25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'dragonfly':
      return (
        <svg className={`botanical-draw ${className}`} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path className="draw-path" d="M16 7 V26" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="16" cy="6" r="1.7" fill="currentColor" />
          <path className="draw-path draw-delay-1" d="M16 12 C11 8, 5 9, 6 13 C7 15, 12 14, 16 12 Z" stroke="currentColor" strokeWidth="1.1" />
          <path className="draw-path draw-delay-1" d="M16 12 C21 8, 27 9, 26 13 C25 15, 20 14, 16 12 Z" stroke="currentColor" strokeWidth="1.1" />
          <path className="draw-path draw-delay-2" d="M16 15 C11 14, 7 17, 9 19 C11 20, 14 17, 16 15 Z" stroke="currentColor" strokeWidth="1.1" />
          <path className="draw-path draw-delay-2" d="M16 15 C21 14, 25 17, 23 19 C21 20, 18 17, 16 15 Z" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'tulip':
      return (
        <svg className={`botanical-draw ${className}`} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path className="draw-path" d="M16 17 V27" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path
            className="draw-path draw-delay-1"
            d="M10 9 C10 14, 12.5 17, 16 17 C19.5 17, 22 14, 22 9 L19 12 L16 7 L13 12 L10 9 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path className="draw-path draw-delay-2" d="M16 24 C13 22, 11 20, 10 18" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'lily':
      return (
        <svg className={`botanical-draw ${className}`} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path className="draw-path" d="M16 16 V27" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path className="draw-path draw-delay-1" d="M16 6 C18 10, 18 13, 16 16 C14 13, 14 10, 16 6 Z" stroke="currentColor" strokeWidth="1.1" />
          <path className="draw-path draw-delay-2" d="M9 11 C12 11, 14 13, 16 16 C12 16, 10 14, 9 11 Z" stroke="currentColor" strokeWidth="1.1" />
          <path className="draw-path draw-delay-2" d="M23 11 C20 11, 18 13, 16 16 C20 16, 22 14, 23 11 Z" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'sunflower':
    default:
      return (
        <svg className={`botanical-draw ${className}`} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle className="draw-path" cx="16" cy="14" r="4" stroke="currentColor" strokeWidth="1.2" />
          <path
            className="draw-path draw-delay-1"
            d="M16 5 V8 M16 20 V23 M7 14 H10 M22 14 H25 M9.6 7.6 L11.8 9.8 M20.2 18.2 L22.4 20.4 M22.4 7.6 L20.2 9.8 M11.8 18.2 L9.6 20.4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path className="draw-path draw-delay-2" d="M16 23 V28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
  }
}
