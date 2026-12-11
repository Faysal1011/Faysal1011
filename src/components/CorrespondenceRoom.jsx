import React, { useEffect, useRef, useState } from 'react';
import {
  LETTER_CLOSING,
  LETTER_PARAGRAPHS,
  LETTER_SIGNATURE,
  LETTER_TITLE,
} from '../data/letter';
import {
  AlpanaCorner,
  BotanicalDividerIcon,
  LotusSealIcon,
} from './Botanicals';

export function CorrespondenceRoom({ onBackToIndex, onPlayChime }) {
  // 'sealed' | 'opening' | 'open'
  const [phase, setPhase] = useState('sealed');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpenLetter = () => {
    if (phase !== 'sealed') return;
    onPlayChime(659.25);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setPhase('open');
      return;
    }

    setPhase('opening');
    timerRef.current = setTimeout(() => {
      setPhase('open');
    }, 780);
  };

  const handleSealAgain = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase('sealed');
    onPlayChime(440);
  };

  const isOpened = phase === 'open';
  const isOpening = phase === 'opening';

  return (
    <section
      className="correspondence-room"
      aria-labelledby={isOpened ? 'correspondence-title' : 'envelope-heading'}
    >
      <div className="collection-nav-bar">
        <button type="button" className="back-link" onClick={onBackToIndex}>
          ← Back to contents
        </button>
      </div>

      <div className={`envelope-chamber ${isOpening ? 'is-opening' : ''} ${isOpened ? 'is-settled' : ''}`}>
        <p id="envelope-heading" className="chapter-number">
          December 11, 2026
        </p>

        <div className="envelope-stage-wrap">
          <div
            className={`physical-envelope ${isOpening ? 'is-opening' : ''} ${isOpened ? 'is-open' : ''}`}
            aria-hidden="true"
          >
            {/* Emerging stationery preview */}
            <div className="envelope-letter-peek">
              <p className="envelope-letter-peek-title">{LETTER_TITLE}</p>
              <div className="envelope-letter-peek-lines" />
              <div className="envelope-letter-peek-lines" />
              <div className="envelope-letter-peek-lines short" />
            </div>

            {/* Dimensional folds */}
            <div className="envelope-pocket">
              <div className="envelope-fold-left" />
              <div className="envelope-fold-right" />
              <div className="envelope-fold-bottom" />
            </div>

            {/* Address on front pocket */}
            <div className="envelope-address-block">
              <span className="envelope-to-label">December 11, 2026</span>
              <span className="envelope-recipient">For Boka</span>
            </div>

            {/* Triangular upper flap */}
            <div className="envelope-flap-wrap">
              <div className="envelope-flap-triangle" />
            </div>

            {/* Botanical lotus wax seal */}
            <div className="envelope-wax-seal">
              <LotusSealIcon size={32} />
            </div>
          </div>
        </div>

        <div className="envelope-actions">
          {phase === 'sealed' && (
            <>
              <button
                type="button"
                className="btn-primary"
                onClick={handleOpenLetter}
              >
                Open the letter
              </button>
              <p className="envelope-hint">
                Tap to unseal and read.
              </p>
            </>
          )}

          {phase === 'opening' && (
            <p className="envelope-hint" aria-live="polite">
              Opening…
            </p>
          )}

          {isOpened && (
            <button
              type="button"
              className="back-link"
              onClick={handleSealAgain}
            >
              Put letter back in envelope
            </button>
          )}
        </div>
      </div>

      {isOpened && (
        <article
          className="stationery-sheet"
          aria-labelledby="correspondence-title"
        >
          <AlpanaCorner className="stationery-corner stationery-corner-tl" />
          <AlpanaCorner className="stationery-corner stationery-corner-br" />

          <div className="letter-inner">
            <p className="stationery-dateline">
              December 11, 2026
            </p>

            <h1 id="correspondence-title" className="letter-heading">
              {LETTER_TITLE}
            </h1>

            <div className="letter-body">
              {LETTER_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="alpana-divider" aria-hidden="true">
              <BotanicalDividerIcon />
            </div>

            <div className="letter-signoff">
              <p style={{ margin: '0 0 0.35rem' }}>{LETTER_CLOSING}</p>
              <p className="letter-signoff-signature" style={{ margin: 0 }}>
                {LETTER_SIGNATURE}
              </p>
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
