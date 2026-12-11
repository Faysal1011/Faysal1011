import React, { useEffect, useRef, useState } from 'react';
import { CASSETTE_INFO } from '../data/personalContent';
import './CassettePlayer.css';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function CassettePlayer({
  src = CASSETTE_INFO.src,
  title = CASSETTE_INFO.title,
  subtitle = CASSETTE_INFO.subtitle,
  onPaperSound,
  onChimeSound,
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [errorNote, setErrorNote] = useState('');

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const onError = () => {
      setIsPlaying(false);
      setErrorNote(CASSETTE_INFO.fallbackHint);
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [src]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    onPaperSound?.();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setErrorNote('');
      await audio.play();
      setIsPlaying(true);
      onChimeSound?.(587.33);
    } catch {
      setErrorNote(CASSETTE_INFO.fallbackHint);
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const nextTime = parseFloat(e.target.value);
    setCurrentTime(nextTime);
    if (audio && Number.isFinite(nextTime)) {
      audio.currentTime = nextTime;
    }
  };

  const handleVolumeChange = (e) => {
    const nextVol = parseFloat(e.target.value);
    setVolume(nextVol);
    if (audioRef.current) {
      audioRef.current.volume = nextVol;
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <aside className="cassette-deck" aria-label="Cassette tape music player">
      <audio ref={audioRef} src={src} preload="metadata" />

      <div className="cassette-shell">
        <span className="cassette-screw tl" aria-hidden="true" />
        <span className="cassette-screw tr" aria-hidden="true" />

        <div className="cassette-label">
          <div className="cassette-label-header">
            <span className="cassette-side">{subtitle}</span>
            <span className={`cassette-tape-state ${isPlaying ? 'is-active' : ''}`}>
              {isPlaying ? CASSETTE_INFO.playingText : CASSETTE_INFO.readyText}
            </span>
          </div>
          <p className="cassette-song-title">{title}</p>
        </div>

        <div className="cassette-window">
          <div className={`cassette-reel ${isPlaying ? 'is-spinning' : ''}`} aria-hidden="true">
            <span className="cassette-reel-hub" />
          </div>

          <div className="cassette-tape-bridge" aria-hidden="true">
            <div
              className="cassette-tape-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className={`cassette-reel ${isPlaying ? 'is-spinning' : ''}`} aria-hidden="true">
            <span className="cassette-reel-hub" />
          </div>
        </div>

        <div className="cassette-transport">
          <button
            type="button"
            className="cassette-play-btn"
            onClick={togglePlay}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
          >
            {isPlaying ? `❚❚ ${CASSETTE_INFO.pauseLabel}` : `▶ ${CASSETTE_INFO.playLabel}`}
          </button>

          <div className="cassette-scrubber">
            <input
              type="range"
              min="0"
              max={duration || 100}
              step="0.1"
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek song position"
            />
            <div className="cassette-time">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <label className="cassette-vol-wrap">
            <span className="cassette-vol-label">Vol</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Cassette volume"
            />
          </label>
        </div>

        {errorNote && (
          <p className="cassette-error-note" role="status">
            {errorNote}
          </p>
        )}
      </div>
    </aside>
  );
}
