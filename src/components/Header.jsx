import React, { useEffect, useRef, useState } from 'react';
import { CHAPTERS, SITE_INFO } from '../data/personalContent';
import { trapFocusInContainer } from '../utils/focusTrap';
import {
  AlpanaBorderStrip,
  BotanicalMotif,
  CameraLineIcon,
  EnvelopeLineIcon,
  LotusSealIcon,
} from './Botanicals';

export function Header({
  activeView,
  activeChapterId,
  scrollProgress,
  onNavigateHome,
  onJumpToChapter,
  onOpenLetter,
  onOpenBooth,
  soundEnabled,
  soundVolume,
  ambientEnabled,
  onToggleSound,
  onChangeVolume,
  onToggleAmbient,
}) {
  const [contentsOpen, setContentsOpen] = useState(false);
  const [soundMenuOpen, setSoundMenuOpen] = useState(false);
  const soundWrapRef = useRef(null);
  const contentsBtnRef = useRef(null);
  const backdropRef = useRef(null);
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (backdropRef.current) {
      backdropRef.current.inert = !contentsOpen;
    }
  }, [contentsOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Tab' && contentsOpen) {
        trapFocusInContainer(e, drawerRef.current);
        return;
      }
      if (e.key === 'Escape') {
        if (soundMenuOpen) {
          setSoundMenuOpen(false);
          return;
        }
        if (contentsOpen) {
          setContentsOpen(false);
          contentsBtnRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [contentsOpen, soundMenuOpen]);

  useEffect(() => {
    if (!soundMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (soundWrapRef.current && !soundWrapRef.current.contains(e.target)) {
        setSoundMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [soundMenuOpen]);

  useEffect(() => {
    if (!contentsOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [contentsOpen]);

  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId);

  const closeDrawer = (restoreFocus = false) => {
    setContentsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => contentsBtnRef.current?.focus());
    }
  };

  return (
    <>
      <header className="site-header">
        <div
          className="reading-progress-line"
          style={{
            transform: `scaleX(${activeView === 'letter' || activeView === 'booth' ? 1 : scrollProgress})`,
          }}
          aria-hidden="true"
        />

        <div className="header-inner">
          <div className="header-brand-row">
            <button
              type="button"
              className="brand-button"
              onClick={() => {
                setContentsOpen(false);
                setSoundMenuOpen(false);
                onNavigateHome();
              }}
            >
              <span className="brand-title">{SITE_INFO.title}</span>
              <span className="brand-subtitle">
                {activeView === 'letter'
                  ? 'Letter · Puzzle, envelope & song'
                  : activeView === 'booth'
                    ? 'Photo Booth · Live camera strip'
                    : activeChapter
                      ? activeChapter.title
                      : SITE_INFO.tagline}
              </span>
            </button>

            <div className="sound-control-wrap sound-control-mobile" ref={null}>
              <button
                type="button"
                className={`sound-btn ${soundEnabled ? 'is-on' : ''}`}
                onClick={() => {
                  if (soundEnabled) setSoundMenuOpen(false);
                  onToggleSound();
                }}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Mute sound effects' : 'Turn on page and chime sounds'}
              >
                <span className="sound-dot" aria-hidden="true" />
                <span>{soundEnabled ? 'On' : 'Sound'}</span>
              </button>
            </div>
          </div>

          <nav className="header-controls" aria-label="Primary navigation">
            <button
              type="button"
              className={`header-link ${activeView === 'book' ? 'is-active' : ''}`}
              onClick={() => {
                setContentsOpen(false);
                setSoundMenuOpen(false);
                onNavigateHome();
              }}
              aria-current={activeView === 'book' ? 'page' : undefined}
            >
              Keepsakes
            </button>

            <button
              type="button"
              className={`header-link ${activeView === 'letter' ? 'is-active' : ''}`}
              onClick={() => {
                setContentsOpen(false);
                setSoundMenuOpen(false);
                onOpenLetter();
              }}
              aria-current={activeView === 'letter' ? 'page' : undefined}
            >
              Letter
            </button>

            <button
              type="button"
              className={`header-link ${activeView === 'booth' ? 'is-active' : ''}`}
              onClick={() => {
                setContentsOpen(false);
                setSoundMenuOpen(false);
                onOpenBooth();
              }}
              aria-current={activeView === 'booth' ? 'page' : undefined}
            >
              Photo Booth
            </button>

            <button
              ref={contentsBtnRef}
              type="button"
              className={`header-link header-link-chapters ${contentsOpen ? 'is-active' : ''}`}
              aria-expanded={contentsOpen}
              aria-controls="contents-drawer"
              onClick={() => {
                setSoundMenuOpen(false);
                setContentsOpen((prev) => !prev);
              }}
            >
              Chapters
            </button>

            <div className="sound-control-wrap sound-control-desktop" ref={soundWrapRef}>
              <button
                type="button"
                className={`sound-btn ${soundEnabled ? 'is-on' : ''} ${soundEnabled ? 'has-gear' : ''}`}
                onClick={() => {
                  if (soundEnabled) setSoundMenuOpen(false);
                  onToggleSound();
                }}
                aria-pressed={soundEnabled}
                aria-label={
                  soundEnabled
                    ? 'Mute sound effects'
                    : 'Turn on page and chime sounds'
                }
              >
                <span className="sound-dot" aria-hidden="true" />
                <span className="sound-label-full">
                  {soundEnabled ? 'Sound on' : 'Sound off'}
                </span>
                <span className="sound-label-short" aria-hidden="true">
                  {soundEnabled ? 'On' : 'Muted'}
                </span>
              </button>

              {soundEnabled && (
                <button
                  type="button"
                  className="sound-gear-btn"
                  aria-expanded={soundMenuOpen}
                  aria-label="Sound settings"
                  onClick={() => setSoundMenuOpen((prev) => !prev)}
                >
                  ▾
                </button>
              )}

              <div
                className={`sound-popover ${soundEnabled && soundMenuOpen ? 'is-open' : ''}`}
                role="dialog"
                aria-label="Audio settings"
                aria-hidden={!(soundEnabled && soundMenuOpen)}
              >
                <label className="sound-slider-row">
                  <span>Volume</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={soundVolume}
                    tabIndex={soundEnabled && soundMenuOpen ? 0 : -1}
                    onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                    aria-label="Master volume"
                  />
                </label>
                <label className="sound-checkbox-row">
                  <input
                    type="checkbox"
                    checked={ambientEnabled}
                    tabIndex={soundEnabled && soundMenuOpen ? 0 : -1}
                    onChange={(e) => onToggleAmbient(e.target.checked)}
                  />
                  <span>Soft background hum</span>
                </label>
              </div>
            </div>
          </nav>
        </div>

        <div className="alpana-trim-bar">
          <AlpanaBorderStrip />
        </div>
      </header>

      <div
        ref={backdropRef}
        className={`contents-backdrop ${contentsOpen ? 'is-open' : ''}`}
        aria-hidden={!contentsOpen}
        onClick={() => closeDrawer(true)}
      >
        <aside
          ref={drawerRef}
          id="contents-drawer"
          className="contents-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Chapters and rooms"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="drawer-top">
            <span className="drawer-kicker">Chapters &amp; Rooms</span>
            <button
              ref={closeBtnRef}
              type="button"
              className="drawer-close"
              onClick={() => closeDrawer(true)}
            >
              Close
            </button>
          </div>

          <ul className="drawer-list">
            <li>
              <button
                type="button"
                className={`drawer-item ${activeView === 'book' && !activeChapterId ? 'is-current' : ''}`}
                onClick={() => {
                  closeDrawer(false);
                  onNavigateHome();
                }}
              >
                <span className="drawer-num drawer-num-icon">
                  <LotusSealIcon size={16} />
                </span>
                <span className="drawer-label">Keepsakes Table</span>
              </button>
            </li>

            {CHAPTERS.map((ch) => (
              <li key={ch.id}>
                <button
                  type="button"
                  className={`drawer-item ${activeView === 'book' && activeChapterId === ch.id ? 'is-current' : ''}`}
                  onClick={() => {
                    closeDrawer(false);
                    onJumpToChapter(ch.id);
                  }}
                >
                  <span className="drawer-num drawer-num-icon">
                    <BotanicalMotif type={ch.motif} size={16} />
                  </span>
                  <span className="drawer-label">{ch.title}</span>
                </button>
              </li>
            ))}

            <li className="drawer-letter-row">
              <button
                type="button"
                className={`drawer-item ${activeView === 'letter' ? 'is-current' : ''}`}
                onClick={() => {
                  closeDrawer(false);
                  onOpenLetter();
                }}
              >
                <span className="drawer-num drawer-num-icon">
                  <EnvelopeLineIcon size={16} />
                </span>
                <span className="drawer-label-stack">
                  <span className="drawer-label">Letter</span>
                  <span className="drawer-sublabel">Puzzle, envelope &amp; song</span>
                </span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className={`drawer-item ${activeView === 'booth' ? 'is-current' : ''}`}
                onClick={() => {
                  closeDrawer(false);
                  onOpenBooth();
                }}
              >
                <span className="drawer-num drawer-num-icon">
                  <CameraLineIcon size={16} />
                </span>
                <span className="drawer-label-stack">
                  <span className="drawer-label">Photo Booth</span>
                  <span className="drawer-sublabel">Live camera strip</span>
                </span>
              </button>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
