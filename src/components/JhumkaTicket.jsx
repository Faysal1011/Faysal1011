import React, { useRef, useState } from 'react';
import { VOUCHER_INFO } from '../data/personalContent';
import './JhumkaTicket.css';

const STORAGE_KEY = 'jhumka_ticket_torn_2026';

export default function JhumkaTicket({
  audioSrc = VOUCHER_INFO.audioSrc,
  onPaperSound,
  onChimeSound,
}) {
  const [isTorn, setIsTorn] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(STORAGE_KEY) === 'true';
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const audioRef = useRef(null);

  const handleTearStub = () => {
    if (isTorn) return;
    setIsTorn(true);
    localStorage.setItem(STORAGE_KEY, 'true');
    onPaperSound?.();
    onChimeSound?.(659.25);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(15);
    }
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    setAudioUnavailable(false);
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsPlaying(false);
        setAudioUnavailable(true);
      });
  };

  const bars = [35, 65, 90, 50, 80, 100, 60, 40, 85, 70, 45, 95, 55, 75, 40, 60];

  return (
    <section className="jhumka-ticket-section" aria-label="Keepsake Voucher">
      <p className="ticket-eyebrow">{VOUCHER_INFO.eyebrow}</p>
      <h2 className="ticket-heading">{VOUCHER_INFO.heading}</h2>

      <div className="ticket-stack">
        <div className="ticket-backdrop" aria-hidden="true" />

        <div className={`ticket-card ${isTorn ? 'is-torn' : ''}`}>
          <div className="ticket-left-tab">
            <span>{VOUCHER_INFO.leftTab}</span>
          </div>

          <div className="ticket-body">
            <span className="ticket-kicker">{VOUCHER_INFO.kicker}</span>
            <h3 className="ticket-title">
              {VOUCHER_INFO.title}
              <span className="ticket-sub">{VOUCHER_INFO.subtitle}</span>
            </h3>

            <div className="ticket-meta-grid">
              <div>
                <span className="meta-label">{VOUCHER_INFO.issuedLabel}</span>
                <span className="meta-value">{VOUCHER_INFO.issuedDate}</span>
              </div>
              <div>
                <span className="meta-label">{VOUCHER_INFO.validLabel}</span>
                <span className="meta-value">{VOUCHER_INFO.validText}</span>
              </div>
            </div>

            <div className="ticket-note-box">
              <span className="meta-label">{VOUCHER_INFO.noteLabel}</span>
              <p className="ticket-handwriting">{VOUCHER_INFO.note}</p>
            </div>

            {isTorn && (
              <div className="ticket-redeemed-stamp" role="status">
                {VOUCHER_INFO.redeemedStamp}
              </div>
            )}
          </div>

          <div className={`ticket-stub ${isTorn ? 'stub-torn' : ''}`}>
            <div className="stub-perforation" aria-hidden="true" />
            <div className="stub-content">
              <button
                type="button"
                className="stub-play-btn"
                onClick={toggleAudio}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? 'Pause voice note' : 'Play voice note'}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>

              <div
                className={`stub-waveform ${isPlaying ? 'playing' : ''}`}
                aria-hidden="true"
              >
                {bars.map((height, idx) => (
                  <span
                    key={idx}
                    style={{
                      height: `${height}%`,
                      animationDelay: `${idx * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {!isTorn ? (
              <button
                type="button"
                className="stub-hint stub-tear-btn"
                onClick={handleTearStub}
              >
                {VOUCHER_INFO.tearPrompt}
              </button>
            ) : (
              <span className="stub-hint">{VOUCHER_INFO.keptLabel}</span>
            )}
          </div>
        </div>
      </div>

      {audioUnavailable && (
        <p className="ticket-audio-status" role="status">
          Tap play once more to hear the voice note.
        </p>
      )}

      <audio
        ref={audioRef}
        src={audioSrc}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setAudioUnavailable(true);
        }}
        preload="none"
      />
    </section>
  );
}
