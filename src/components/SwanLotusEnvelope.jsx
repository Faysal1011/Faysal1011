import React from 'react';
import './SwanLotusEnvelope.css';

function ScallopedMoonSealSvg() {
  const lobes = Array.from({ length: 18 }, (_, i) => {
    const angle = i * 20;
    return (
      <circle
        key={angle}
        cx="36"
        cy="7"
        r="5.2"
        fill="#7c1d23"
        stroke="#4f0e12"
        strokeWidth="0.7"
        transform={`rotate(${angle} 36 36)`}
      />
    );
  });

  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="sealWaxGrad" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#a82c34" />
          <stop offset="68%" stopColor="#7b1b21" />
          <stop offset="100%" stopColor="#560f14" />
        </radialGradient>
        <linearGradient id="sealGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8df8a" />
          <stop offset="55%" stopColor="#dfb142" />
          <stop offset="100%" stopColor="#b8841e" />
        </linearGradient>
      </defs>

      {/* Scalloped outer wax edge */}
      {lobes}
      <circle
        cx="36"
        cy="36"
        r="27.5"
        fill="url(#sealWaxGrad)"
        stroke="#4a0d11"
        strokeWidth="1.2"
      />
      <circle
        cx="36"
        cy="36"
        r="23.5"
        stroke="rgba(246, 214, 122, 0.35)"
        strokeWidth="1"
      />

      {/* Crescent moon & four-point star */}
      <path
        d="M41.5 22.5 C31.5 22.5, 24.5 29.8, 24.5 39.2 C24.5 46.8, 29.8 52.2, 37.8 52.8 C31.8 49.4, 29.5 43.2, 31.2 35.8 C32.6 29.8, 36.6 25.2, 41.5 22.5 Z"
        fill="url(#sealGoldGrad)"
      />
      <path
        d="M44.5 27.5 L46.1 31.4 L50 33 L46.1 34.6 L44.5 38.5 L42.9 34.6 L39 33 L42.9 31.4 Z"
        fill="url(#sealGoldGrad)"
      />
      <circle cx="48.5" cy="40.5" r="1.2" fill="#f3cf6b" />
    </svg>
  );
}

function FourPointStar({ x, y, scale = 1 }) {
  return (
    <path
      d={`M${x} ${y - 7 * scale} Q${x} ${y} ${x + 7 * scale} ${y} Q${x} ${y} ${x} ${y + 7 * scale} Q${x} ${y} ${x - 7 * scale} ${y} Q${x} ${y} ${x} ${y - 7 * scale} Z`}
      fill="#cfa044"
      opacity="0.78"
    />
  );
}

export function SwanLotusEnvelope({
  phase = 'sealed', // 'sealed' | 'opening' | 'open'
  canOpen = true,
  onOpen,
  recipientLabel = 'For Boka',
  letterExcerpt = 'To the one who made ordinary things worth keeping.',
  sealAriaLabel = 'Break moon seal and open the letter',
}) {
  const isOpening = phase === 'opening';
  const isOpen = phase === 'open';
  const isSealed = phase === 'sealed';

  return (
    <div className="swan-envelope-wrap">
      <div
        className={`swan-envelope-card ${isSealed ? 'is-sealed' : ''} ${
          isOpening ? 'is-opening' : ''
        } ${isOpen ? 'is-open' : ''}`}
      >
        {/* Background illustrated body: clouds, stars, swans, lotuses & crimson band */}
        <svg
          className="swan-envelope-art"
          viewBox="0 0 390 268"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyWarmGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbeed5" />
              <stop offset="65%" stopColor="#f3dab0" />
              <stop offset="100%" stopColor="#e6c38c" />
            </linearGradient>
            <linearGradient id="crimsonBandGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6c1419" />
              <stop offset="50%" stopColor="#8d1d22" />
              <stop offset="100%" stopColor="#651116" />
            </linearGradient>
            <linearGradient id="lotusPetalGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6b5b4" />
              <stop offset="65%" stopColor="#df7e82" />
              <stop offset="100%" stopColor="#b8545b" />
            </linearGradient>
          </defs>

          <rect width="390" height="268" rx="4" fill="url(#skyWarmGrad)" />

          {/* Soft parchment clouds & stars */}
          <path
            d="M36 108 C42 94, 58 92, 68 98 C76 84, 98 84, 108 96 C120 94, 130 102, 128 112"
            stroke="#d4aa62"
            strokeWidth="1.2"
            fill="rgba(255, 250, 236, 0.42)"
          />
          <path
            d="M262 106 C270 92, 290 90, 302 98 C314 86, 336 88, 344 102 C354 102, 360 110, 356 118"
            stroke="#d4aa62"
            strokeWidth="1.2"
            fill="rgba(255, 250, 236, 0.42)"
          />
          <FourPointStar x={148} y={96} scale={0.85} />
          <FourPointStar x={242} y={98} scale={0.85} />

          {/* Shimmering lake water band */}
          <rect x="0" y="166" width="390" height="54" fill="#e6c38c" opacity="0.65" />
          <line x1="115" y1="184" x2="275" y2="184" stroke="#cfa154" strokeWidth="1" opacity="0.6" />
          <line x1="135" y1="196" x2="255" y2="196" stroke="#cfa154" strokeWidth="1" opacity="0.5" />

          {/* Left Swan */}
          <g transform="translate(135, 134)">
            <path
              d="M26 32 C12 32, 4 25, 6 17 C8 11, 16 11, 20 15 C23 9, 26 2, 31 1 C35 0, 38 3, 37 6 C36 9, 32 9, 31 7 C29 14, 28 22, 36 27 C41 30, 37 33, 26 32 Z"
              fill="#fffdf8"
              stroke="#8c6a43"
              strokeWidth="1.1"
            />
            <path d="M37 5 L42 6.2 L37 7.5 Z" fill="#d97b38" />
          </g>

          {/* Right Swan */}
          <g transform="translate(255, 134) scale(-1, 1)">
            <path
              d="M26 32 C12 32, 4 25, 6 17 C8 11, 16 11, 20 15 C23 9, 26 2, 31 1 C35 0, 38 3, 37 6 C36 9, 32 9, 31 7 C29 14, 28 22, 36 27 C41 30, 37 33, 26 32 Z"
              fill="#fffdf8"
              stroke="#8c6a43"
              strokeWidth="1.1"
            />
            <path d="M37 5 L42 6.2 L37 7.5 Z" fill="#d97b38" />
          </g>

          {/* Left & Right side lotus stems */}
          <path d="M26 196 C24 156, 26 122, 24 94" stroke="#576b3b" strokeWidth="1.4" />
          <ellipse cx="24" cy="91" rx="4.5" ry="7" fill="url(#lotusPetalGrad)" stroke="#7d2e35" strokeWidth="0.9" />
          <ellipse cx="26" cy="126" rx="4" ry="6" fill="url(#lotusPetalGrad)" stroke="#7d2e35" strokeWidth="0.9" />

          <path d="M364 196 C366 156, 364 122, 366 94" stroke="#576b3b" strokeWidth="1.4" />
          <ellipse cx="366" cy="91" rx="4.5" ry="7" fill="url(#lotusPetalGrad)" stroke="#7d2e35" strokeWidth="0.9" />
          <ellipse cx="364" cy="126" rx="4" ry="6" fill="url(#lotusPetalGrad)" stroke="#7d2e35" strokeWidth="0.9" />

          {/* Lily pads & blooming lotuses along the bank */}
          <ellipse cx="52" cy="186" rx="24" ry="8" fill="#637843" stroke="#3c4c26" strokeWidth="1" />
          <ellipse cx="338" cy="186" rx="24" ry="8" fill="#637843" stroke="#3c4c26" strokeWidth="1" />

          {/* Left blooming lotus */}
          <g transform="translate(56, 152)">
            <path d="M18 28 C12 20, 13 8, 18 2 C23 8, 24 20, 18 28 Z" fill="url(#lotusPetalGrad)" stroke="#7a2a31" strokeWidth="1" />
            <path d="M18 28 C8 25, 4 16, 8 10 C13 13, 16 20, 18 28 Z" fill="url(#lotusPetalGrad)" stroke="#7a2a31" strokeWidth="1" />
            <path d="M18 28 C28 25, 32 16, 28 10 C23 13, 20 20, 18 28 Z" fill="url(#lotusPetalGrad)" stroke="#7a2a31" strokeWidth="1" />
          </g>

          {/* Right blooming lotus */}
          <g transform="translate(316, 152)">
            <path d="M18 28 C12 20, 13 8, 18 2 C23 8, 24 20, 18 28 Z" fill="url(#lotusPetalGrad)" stroke="#7a2a31" strokeWidth="1" />
            <path d="M18 28 C8 25, 4 16, 8 10 C13 13, 16 20, 18 28 Z" fill="url(#lotusPetalGrad)" stroke="#7a2a31" strokeWidth="1" />
            <path d="M18 28 C28 25, 32 16, 28 10 C23 13, 20 20, 18 28 Z" fill="url(#lotusPetalGrad)" stroke="#7a2a31" strokeWidth="1" />
          </g>

          {/* Lower crimson river border with golden ripples */}
          <path
            d="M0 208 Q97 196 195 208 T390 208 V268 H0 Z"
            fill="url(#crimsonBandGrad)"
          />
          <path
            d="M12 222 Q105 214 195 224 T378 220"
            stroke="#e8be66"
            strokeWidth="1.2"
            opacity="0.72"
          />
          <path
            d="M28 236 Q120 228 210 238 T364 234"
            stroke="#e8be66"
            strokeWidth="1"
            opacity="0.55"
          />

          {/* Center lotus on the crimson wave */}
          <g transform="translate(114, 192)">
            <path d="M16 24 C11 17, 12 7, 16 2 C20 7, 21 17, 16 24 Z" fill="url(#lotusPetalGrad)" stroke="#5c1317" strokeWidth="0.9" />
            <path d="M16 24 C7 22, 4 14, 7 9 C11 12, 14 17, 16 24 Z" fill="url(#lotusPetalGrad)" stroke="#5c1317" strokeWidth="0.9" />
            <path d="M16 24 C25 22, 28 14, 25 9 C21 12, 18 17, 16 24 Z" fill="url(#lotusPetalGrad)" stroke="#5c1317" strokeWidth="0.9" />
          </g>
        </svg>

        {/* Rising letter sheet inside the pocket */}
        <div className="swan-letter-slip" aria-hidden="true">
          <p className="swan-letter-quote">{letterExcerpt}</p>
          <div className="swan-letter-lines">
            <span />
            <span />
          </div>
          <span className="swan-letter-signoff">December 11, 2026</span>
        </div>

        {/* Lower pocket fold & "For Boka" label */}
        <div className="swan-envelope-pocket" aria-hidden="true">
          <svg viewBox="0 0 390 268" width="100%" height="100%">
            <polygon
              points="0,268 195,148 390,268"
              fill="rgba(246, 224, 184, 0.52)"
              stroke="rgba(125, 36, 36, 0.22)"
              strokeWidth="1.1"
            />
          </svg>
        </div>

        <div className="swan-address-tag" aria-hidden="true">
          <span className="swan-address-text">{recipientLabel}</span>
        </div>

        {/* Hinged top V-flap with vine tendrils & four-point stars */}
        <div className="swan-flap-wrap" aria-hidden="true">
          <svg
            className="swan-flap-svg"
            viewBox="0 0 390 148"
            preserveAspectRatio="none"
          >
            <polygon
              points="0,0 390,0 195,144"
              fill="#f7e7c8"
              stroke="rgba(125, 36, 36, 0.24)"
              strokeWidth="1.2"
            />
            {/* Delicate vine tendrils curving toward the seal */}
            <path
              d="M112 56 C132 76, 152 74, 168 62"
              stroke="#5b6f3d"
              strokeWidth="1.25"
              fill="none"
            />
            <path
              d="M278 56 C258 76, 238 74, 222 62"
              stroke="#5b6f3d"
              strokeWidth="1.25"
              fill="none"
            />
            <circle cx="128" cy="67" r="2.2" fill="#d47279" />
            <circle cx="262" cy="67" r="2.2" fill="#d47279" />
            <FourPointStar x={82} y={24} scale={0.9} />
            <FourPointStar x={308} y={24} scale={0.9} />
            <FourPointStar x={195} y={22} scale={0.75} />
          </svg>
        </div>

        {/* Interactive or static wax seal */}
        {isSealed && canOpen ? (
          <button
            type="button"
            className="swan-wax-seal is-interactive"
            onClick={onOpen}
            aria-label={sealAriaLabel}
          >
            <ScallopedMoonSealSvg />
          </button>
        ) : (
          <div className="swan-wax-seal" aria-hidden="true">
            <ScallopedMoonSealSvg />
          </div>
        )}
      </div>
    </div>
  );
}
