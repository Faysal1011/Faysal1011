import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  LETTER_CONTENT,
  SITE_INFO,
} from '../data/personalContent';
import {
  AlpanaCorner,
  BotanicalDividerIcon,
} from './Botanicals';
import JhumkaTicket from './JhumkaTicket';
import PicturePuzzle from './PicturePuzzle';
import CassettePlayer from './CassettePlayer';
import { SwanLotusEnvelope } from './SwanLotusEnvelope';

export function CorrespondenceRoom({
  onBackToBook,
  onOpenBooth,
  onPaperSound,
  onChimeSound,
}) {
  // 'sealed' | 'opening' | 'open'
  const [phase, setPhase] = useState('sealed');
  const [puzzleSolved, setPuzzleSolved] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('picture_puzzle_solved_2026') === 'true';
  });
  const timerRef = useRef(null);
  const letterRef = useRef(null);
  const envelopeRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'open' || !letterRef.current) return undefined;
    const frame = requestAnimationFrame(() => {
      letterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const handleOpenLetter = () => {
    if (phase !== 'sealed' || !puzzleSolved) return;
    onPaperSound?.();

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setPhase('open');
      onChimeSound?.(659.25);
      return;
    }

    setPhase('opening');
    timerRef.current = window.setTimeout(() => {
      setPhase('open');
      onChimeSound?.(659.25);
    }, 640);
  };

  const handleSealAgain = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('sealed');
    onPaperSound?.();
  };

  const handlePuzzleSolved = useCallback(() => {
    setPuzzleSolved(true);
  }, []);

  const handlePuzzleReset = useCallback(() => {
    setPuzzleSolved(false);
    setPhase('sealed');
  }, []);

  const isOpened = phase === 'open';
  const isOpening = phase === 'opening';

  return (
    <section
      className="correspondence-room"
      aria-labelledby={isOpened ? 'correspondence-title' : 'envelope-heading'}
    >
      <div className="room-top-bar">
        <button
          type="button"
          className="quiet-back-btn"
          onClick={onBackToBook}
        >
          ← Back to Keepsakes
        </button>
      </div>

      <PicturePuzzle
        imageSrc="/assets/personal/close-up-portrait.jpg"
        onSolved={handlePuzzleSolved}
        onReset={handlePuzzleReset}
        onSwapSound={onPaperSound}
        onChimeSound={onChimeSound}
      />

      <div
        ref={envelopeRef}
        className={`envelope-chamber ${isOpening ? 'is-opening' : ''} ${isOpened ? 'is-settled' : ''}`}
      >
        <p id="envelope-heading" className="chapter-numeral">
          Step 2 · {SITE_INFO.anniversaryLongDate}
        </p>

        <SwanLotusEnvelope
          phase={phase}
          canOpen={puzzleSolved}
          onOpen={handleOpenLetter}
          recipientLabel={LETTER_CONTENT.recipientLabel}
          letterExcerpt={LETTER_CONTENT.envelopeExcerpt}
          sealAriaLabel="Break wax seal and open the letter"
        />

        <div className="envelope-actions">
          {phase === 'sealed' && (
            <>
              <button
                type="button"
                className="btn-editorial-primary"
                onClick={handleOpenLetter}
                disabled={!puzzleSolved}
              >
                {puzzleSolved ? 'Open the letter' : 'Finish the puzzle above first'}
              </button>
              <p className="envelope-hint">
                {puzzleSolved
                  ? 'Tap the wax seal or press the button to open it.'
                  : 'Once all 16 pieces match, the wax seal will unlock.'}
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
              className="quiet-back-btn"
              onClick={handleSealAgain}
            >
              Tuck letter back into envelope
            </button>
          )}
        </div>
      </div>

      {isOpened && (
        <>
          <article
            ref={letterRef}
            className="stationery-sheet"
            aria-labelledby="correspondence-title"
          >
            <AlpanaCorner className="stationery-corner stationery-corner-tl" />
            <AlpanaCorner className="stationery-corner stationery-corner-tr" />
            <AlpanaCorner className="stationery-corner stationery-corner-bl" />
            <AlpanaCorner className="stationery-corner stationery-corner-br" />

            <div className="letter-inner">
              <p className="stationery-dateline">{LETTER_CONTENT.dateline}</p>

              <h1 id="correspondence-title" className="letter-heading">
                {LETTER_CONTENT.title}
              </h1>

              <CassettePlayer
                onPaperSound={onPaperSound}
                onChimeSound={onChimeSound}
              />

              <div className="letter-body">
                {LETTER_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="chapter-rule" aria-hidden="true">
                <BotanicalDividerIcon />
              </div>

              <div className="letter-signoff">
                <p className="letter-closing-line">{LETTER_CONTENT.closing}</p>
                <p className="letter-signoff-signature">
                  {LETTER_CONTENT.signature}
                </p>
              </div>
            </div>
          </article>

          <JhumkaTicket onPaperSound={onPaperSound} onChimeSound={onChimeSound} />

          <div className="room-next-bridge">
            <button
              type="button"
              className="quiet-back-btn"
              onClick={onBackToBook}
            >
              ← Back to Keepsakes
            </button>
            {onOpenBooth && (
              <button
                type="button"
                className="btn-editorial-primary"
                onClick={() => {
                  onChimeSound?.(659.25);
                  onOpenBooth();
                }}
              >
                Step into Photo Booth →
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
