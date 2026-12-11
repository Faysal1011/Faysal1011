import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GATE_COPY, SITE_INFO } from '../data/personalContent';
import { trapFocusInContainer } from '../utils/focusTrap';
import './FloralGate.css';

const PASSCODE = SITE_INFO.passcode; // Dec 11, 2025
const SESSION_KEY = 'ttwk_unlocked_2026';

// Deterministic pseudo-random helper so flower layouts stay consistent
function seeded(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function SunflowerSvg() {
  const petals = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <svg viewBox="0 0 120 120" className="flower-art" aria-hidden="true">
      <defs>
        <radialGradient id="sfCenter" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#6b4423" />
          <stop offset="70%" stopColor="#3d2410" />
          <stop offset="100%" stopColor="#261508" />
        </radialGradient>
        <linearGradient id="sfPetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe169" />
          <stop offset="65%" stopColor="#f2b229" />
          <stop offset="100%" stopColor="#d48817" />
        </linearGradient>
      </defs>
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="60"
          cy="22"
          rx="8.5"
          ry="24"
          fill="url(#sfPetal)"
          stroke="rgba(180,110,15,0.28)"
          strokeWidth="0.8"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="22" fill="url(#sfCenter)" />
      <circle
        cx="60"
        cy="60"
        r="17"
        fill="none"
        stroke="rgba(242,178,41,0.32)"
        strokeWidth="1.5"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

function LilySvg({ variant = 'white' }) {
  const petals = [0, 60, 120, 180, 240, 300];
  const isPink = variant === 'pink';
  return (
    <svg viewBox="0 0 120 120" className="flower-art" aria-hidden="true">
      <defs>
        <radialGradient id={`lilyGrad-${variant}`} cx="50%" cy="75%" r="75%">
          <stop offset="0%" stopColor={isPink ? '#d97687' : '#d8e3b8'} />
          <stop offset="45%" stopColor={isPink ? '#f4b6c2' : '#fffdf7'} />
          <stop offset="100%" stopColor={isPink ? '#fde4ea' : '#f7f2e4'} />
        </radialGradient>
      </defs>
      {petals.map((deg) => (
        <path
          key={deg}
          d="M60 60 C46 38, 48 16, 60 8 C72 16, 74 38, 60 60 Z"
          fill={`url(#lilyGrad-${variant})`}
          stroke={isPink ? 'rgba(185,95,112,0.3)' : 'rgba(165,155,135,0.32)'}
          strokeWidth="0.9"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="41"
            stroke="#9fb36b"
            strokeWidth="1.2"
          />
          <ellipse cx="60" cy="40" rx="2.3" ry="1.3" fill="#c97a2b" />
        </g>
      ))}
    </svg>
  );
}

function TulipSvg({ variant = 'pink' }) {
  const palettes = {
    pink: ['#f8c5d0', '#e5869b', '#c95c75'],
    amber: ['#ffe599', '#f3b749', '#d68a24'],
    cream: ['#fffdf8', '#f5ebd6', '#dfd0b4'],
  };
  const [light, mid, dark] = palettes[variant] || palettes.pink;

  return (
    <svg viewBox="0 0 110 120" className="flower-art" aria-hidden="true">
      {/* Left & right outer petals */}
      <path
        d="M55 96 C26 92, 22 52, 34 26 C44 38, 50 56, 55 96 Z"
        fill={mid}
        stroke={dark}
        strokeWidth="0.8"
      />
      <path
        d="M55 96 C84 92, 88 52, 76 26 C66 38, 60 56, 55 96 Z"
        fill={mid}
        stroke={dark}
        strokeWidth="0.8"
      />
      {/* Center cup petal */}
      <path
        d="M55 96 C36 86, 36 44, 55 18 C74 44, 74 86, 55 96 Z"
        fill={light}
        stroke={dark}
        strokeWidth="0.9"
      />
    </svg>
  );
}

function FlowerItem({ type }) {
  if (type === 'sunflower') return <SunflowerSvg />;
  if (type === 'lily-white') return <LilySvg variant="white" />;
  if (type === 'lily-pink') return <LilySvg variant="pink" />;
  if (type === 'tulip-amber') return <TulipSvg variant="amber" />;
  if (type === 'tulip-cream') return <TulipSvg variant="cream" />;
  return <TulipSvg variant="pink" />;
}

export function FloralGate({
  onUnlock,
  onPaperSound,
  onChimeSound,
  onEnableSoundPrompt,
}) {
  // 'curtain' -> 'keypad' -> 'unlocking' -> 'done'
  const [stage, setStage] = useState(() => {
    if (typeof window === 'undefined') return 'curtain';
    if (sessionStorage.getItem(SESSION_KEY) === 'true') return 'done';
    return 'curtain';
  });
  const [digits, setDigits] = useState('');
  const [isWrong, setIsWrong] = useState(false);
  const gateRef = useRef(null);
  const bouquetBtnRef = useRef(null);
  const firstKeyRef = useRef(null);
  const timersRef = useRef([]);

  // Build lush left & right floral curtains of lilies, tulips, and sunflowers
  const { leftFlowers, rightFlowers } = useMemo(() => {
    const types = [
      'sunflower',
      'lily-white',
      'tulip-pink',
      'lily-pink',
      'tulip-amber',
      'sunflower',
      'lily-white',
      'tulip-cream',
    ];

    const buildSide = (sideOffset) =>
      Array.from({ length: 34 }, (_, idx) => {
        const s1 = seeded(idx + sideOffset);
        const s2 = seeded(idx * 3 + sideOffset + 19);
        const s3 = seeded(idx * 7 + sideOffset + 41);
        return {
          id: `${sideOffset}-${idx}`,
          type: types[(idx + sideOffset) % types.length],
          top: `${-6 + s1 * 106}%`,
          x: `${-10 + s2 * 96}%`,
          size: Math.round(98 + s3 * 68),
          rotate: Math.round((s2 - 0.5) * 64),
          delay: `${Math.round(s1 * 220)}ms`,
        };
      });

    return {
      leftFlowers: buildSide(1),
      rightFlowers: buildSide(50),
    };
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (stage === 'done') return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (stage === 'curtain') {
      requestAnimationFrame(() => bouquetBtnRef.current?.focus());
    } else if (stage === 'keypad') {
      const focusTimer = window.setTimeout(() => firstKeyRef.current?.focus(), 260);
      timersRef.current.push(focusTimer);
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [stage]);

  const handlePartCurtain = useCallback(() => {
    if (stage !== 'curtain') return;
    onEnableSoundPrompt?.();
    onPaperSound?.();
    setStage('keypad');
  }, [stage, onEnableSoundPrompt, onPaperSound]);

  const handleDigitPress = useCallback(
    (num) => {
      if (stage !== 'keypad' || isWrong) return;
      onChimeSound?.(440 + digits.length * 32);

      const next = `${digits}${num}`.slice(0, PASSCODE.length);
      setDigits(next);

      if (next.length === PASSCODE.length) {
        if (next === PASSCODE) {
          setStage('unlocking');
          onChimeSound?.(659.25);
          sessionStorage.setItem(SESSION_KEY, 'true');
          const unlockTimer = window.setTimeout(() => {
            setStage('done');
            onUnlock?.();
          }, 950);
          timersRef.current.push(unlockTimer);
        } else {
          setIsWrong(true);
          if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate([40, 40, 40]);
          }
          const resetTimer = window.setTimeout(() => {
            setDigits('');
            setIsWrong(false);
          }, 650);
          timersRef.current.push(resetTimer);
        }
      }
    },
    [stage, isWrong, digits, onChimeSound, onUnlock]
  );

  const handleBackspace = useCallback(() => {
    if (stage !== 'keypad' || isWrong || digits.length === 0) return;
    onPaperSound?.();
    setDigits((prev) => prev.slice(0, -1));
  }, [stage, isWrong, digits.length, onPaperSound]);

  // Physical keyboard support (0-9 + Backspace + Enter to part curtain + focus trap)
  useEffect(() => {
    if (stage === 'done') return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Tab') {
        trapFocusInContainer(e, gateRef.current);
        return;
      }
      if (stage === 'curtain' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handlePartCurtain();
        return;
      }
      if (stage !== 'keypad') return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigitPress(e.key);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        handleBackspace();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, handlePartCurtain, handleDigitPress, handleBackspace]);

  if (stage === 'done') return null;

  const isParted = stage === 'keypad' || stage === 'unlocking';
  const isUnlocking = stage === 'unlocking';

  return (
    <div
      ref={gateRef}
      className={`floral-gate ${isParted ? 'is-parted' : ''} ${
        isUnlocking ? 'is-unlocking' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Private anniversary keepsake lock screen"
    >
      {/* Warm Watercolor Sky & Gold-Rimmed Clouds Backdrop */}
      <div className="floral-sky" aria-hidden="true">
        <div className="watercolor-wash watercolor-wash-1" />
        <div className="watercolor-wash watercolor-wash-2" />

        {/* Gold Crescent Moon */}
        <svg className="sky-moon" viewBox="0 0 90 90" fill="none">
          <path
            d="M58 14 C34 16, 18 36, 22 60 C25 76, 40 84, 56 80 C41 75, 33 60, 36 44 C39 29, 48 19, 58 14 Z"
            fill="#e5c158"
            stroke="#c59b27"
            strokeWidth="1.4"
          />
        </svg>

        {/* Gold Heart Charm */}
        <svg className="sky-heart" viewBox="0 0 80 74" fill="none">
          <path
            d="M40 66 C40 66, 8 45, 8 24 C8 13, 17 6, 27 6 C33 6, 38 10, 40 15 C42 10, 47 6, 53 6 C63 6, 72 13, 72 24 C72 45, 40 66, 40 66 Z"
            fill="#ebd07a"
            stroke="#c59b27"
            strokeWidth="1.4"
          />
        </svg>

        {/* Watercolor Clouds */}
        <svg className="sky-cloud sky-cloud-left" viewBox="0 0 260 120" fill="none">
          <path
            d="M28 96 H228 C244 96, 252 82, 242 70 C235 61, 220 60, 212 64 C208 42, 188 28, 166 32 C152 16, 124 14, 108 30 C92 22, 70 28, 62 46 C40 46, 20 62, 18 80 C16 90, 22 96, 28 96 Z"
            fill="rgba(255, 252, 242, 0.85)"
            stroke="#d4b14b"
            strokeWidth="1.6"
          />
        </svg>
        <svg className="sky-cloud sky-cloud-right" viewBox="0 0 240 110" fill="none">
          <path
            d="M24 88 H212 C226 88, 234 76, 224 64 C216 56, 204 56, 196 60 C192 40, 174 28, 154 32 C140 16, 114 16, 100 32 C82 26, 62 34, 56 50 C36 50, 18 64, 18 78 C18 84, 20 88, 24 88 Z"
            fill="rgba(255, 252, 242, 0.85)"
            stroke="#d4b14b"
            strokeWidth="1.6"
          />
        </svg>
      </div>

      {/* Center Lock & Keypad */}
      <div className={`lock-centerpiece ${isWrong ? 'is-shaking' : ''}`}>
        {/* Golden Heart Padlock */}
        <div className="heart-padlock-wrap" aria-hidden="true">
          <svg className="heart-padlock-svg" viewBox="0 0 120 132" fill="none">
            {/* Shackle */}
            <path
              className="padlock-shackle"
              d="M38 56 V36 C38 22, 48 12, 60 12 C72 12, 82 22, 82 36 V56"
              stroke="#c99e2c"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Key hanging on right */}
            <g className="padlock-key">
              <circle cx="96" cy="48" r="8" stroke="#c99e2c" strokeWidth="3" fill="#f7e39c" />
              <path d="M102 54 L114 66 M109 61 L113 57 M112 64 L116 60" stroke="#b88b1e" strokeWidth="2.6" strokeLinecap="round" />
            </g>
            {/* Heart Body */}
            <path
              d="M60 122 C60 122, 16 94, 16 66 C16 51, 28 41, 41 41 C49 41, 56 46, 60 53 C64 46, 71 41, 79 41 C92 41, 104 51, 104 66 C104 94, 60 122, 60 122 Z"
              fill="#edd174"
              stroke="#bf9322"
              strokeWidth="2.2"
            />
            {/* Keyhole */}
            <circle cx="60" cy="72" r="6.5" fill="#6e4f12" />
            <path d="M57 75 L55 91 H65 L63 75 Z" fill="#6e4f12" />
          </svg>
        </div>

        <p className="lock-dedication">
          <span>{GATE_COPY.dedicationTitle}</span>
          <small>{GATE_COPY.dedicationSubtitle}</small>
        </p>

        {/* 8 Passcode Dots for 11122025 */}
        <div
          className="passcode-dots"
          role="status"
          aria-label={`${digits.length} of ${PASSCODE.length} digits entered`}
        >
          {Array.from({ length: PASSCODE.length }).map((_, idx) => (
            <span
              key={idx}
              className={`passcode-dot ${idx < digits.length ? 'is-filled' : ''} ${
                isWrong ? 'is-error' : ''
              }`}
            />
          ))}
        </div>

        <p className="passcode-hint">
          {isWrong ? GATE_COPY.promptError : GATE_COPY.promptDefault}
        </p>

        {/* Tactile 0–9 Keypad */}
        <div className="keypad-grid" role="group" aria-label="Numeric passcode keypad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              ref={num === '1' ? firstKeyRef : undefined}
              type="button"
              className="keypad-btn"
              onClick={() => handleDigitPress(num)}
            >
              {num}
            </button>
          ))}
          <div className="keypad-spacer" aria-hidden="true" />
          <button
            type="button"
            className="keypad-btn"
            onClick={() => handleDigitPress('0')}
          >
            0
          </button>
          <button
            type="button"
            className="keypad-btn keypad-btn-back"
            onClick={handleBackspace}
            aria-label="Delete last digit"
          >
            ⌫
          </button>
        </div>
      </div>

      {/* Left & Right Parting Floral Curtains (Lilies, Sunflowers, Tulips) */}
      <div className="floral-curtain floral-curtain-left" aria-hidden="true">
        {leftFlowers.map((f) => (
          <div
            key={f.id}
            className="curtain-flower"
            style={{
              top: f.top,
              left: f.x,
              width: `${f.size}px`,
              height: `${f.size}px`,
              transform: `rotate(${f.rotate}deg)`,
              transitionDelay: f.delay,
            }}
          >
            <FlowerItem type={f.type} />
          </div>
        ))}
      </div>

      <div className="floral-curtain floral-curtain-right" aria-hidden="true">
        {rightFlowers.map((f) => (
          <div
            key={f.id}
            className="curtain-flower"
            style={{
              top: f.top,
              right: f.x,
              width: `${f.size}px`,
              height: `${f.size}px`,
              transform: `rotate(${f.rotate}deg)`,
              transitionDelay: f.delay,
            }}
          >
            <FlowerItem type={f.type} />
          </div>
        ))}
      </div>

      {/* Initial Bouquet Cover Prompt */}
      {stage === 'curtain' && (
        <div className="curtain-cover-prompt">
          <button
            ref={bouquetBtnRef}
            type="button"
            className="bouquet-open-btn"
            onClick={handlePartCurtain}
          >
            <span className="bouquet-open-kicker">{GATE_COPY.kicker}</span>
            <span className="bouquet-open-title">{GATE_COPY.title}</span>
            <span className="bouquet-open-action">{GATE_COPY.actionHint}</span>
          </button>
        </div>
      )}
    </div>
  );
}
