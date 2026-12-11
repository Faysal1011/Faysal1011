import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from './data/personalContent';
import { Header } from './components/Header';
import { FloralGate } from './components/FloralGate';
import { KeepsakeTable } from './components/KeepsakeTable';
import { GuidedBook } from './components/GuidedBook';
import { CorrespondenceRoom } from './components/CorrespondenceRoom';
import { PhotoBooth } from './components/PhotoBooth';
import { Footer } from './components/Footer';
import { BotanicalDividerIcon } from './components/Botanicals';
import { AsciiButterflies } from './butterflies/react';
import {
  playGlassyChime,
  playPaperRustle,
  playPencilStroke,
  setSoundState,
  stopAmbientTone,
} from './utils/sound';
import { applySunflowerCursors } from './utils/sunflowerCursors';

const CHAPTER_IDS = new Set(CHAPTERS.map((ch) => ch.id));

function getInitialHashTarget() {
  if (typeof window === 'undefined') return { view: 'book', chapterId: null };
  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash === 'letter') {
    return { view: 'letter', chapterId: null };
  }
  if (rawHash === 'booth' || rawHash.startsWith('booth?')) {
    return { view: 'booth', chapterId: null };
  }
  if (rawHash && CHAPTER_IDS.has(rawHash)) {
    return { view: 'book', chapterId: rawHash };
  }
  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (cleanPath === 'letter') {
    return { view: 'letter', chapterId: null };
  }
  if (cleanPath === 'booth') {
    return { view: 'booth', chapterId: null };
  }
  return { view: 'book', chapterId: null };
}

export default function App() {
  const initialTargetRef = useRef(getInitialHashTarget());

  const [view, setView] = useState(initialTargetRef.current.view);
  const [activeChapterId, setActiveChapterId] = useState(
    initialTargetRef.current.chapterId
  );
  const [pendingScrollChapter, setPendingScrollChapter] = useState(
    initialTargetRef.current.chapterId
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('ttwk_unlocked_2026') === 'true';
  });

  // Sound is always muted by default and never autoplays
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundVolume, setSoundVolume] = useState(0.45);
  const [ambientEnabled, setAmbientEnabled] = useState(false);

  const chromeRef = useRef(null);

  useEffect(() => {
    applySunflowerCursors();
  }, []);

  useEffect(() => {
    if (chromeRef.current) {
      chromeRef.current.inert = !isUnlocked;
    }
  }, [isUnlocked]);

  // Reliably scroll to a requested chapter once the 'book' view is mounted
  useEffect(() => {
    if (view !== 'book' || !pendingScrollChapter) return undefined;

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(pendingScrollChapter);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const heading = document.getElementById(`heading-${pendingScrollChapter}`);
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }
      setPendingScrollChapter(null);
    });

    return () => cancelAnimationFrame(frame);
  }, [view, pendingScrollChapter]);

  // Sync URL hash back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');

      if (hash === 'letter') {
        setView('letter');
        setActiveChapterId(null);
        setPendingScrollChapter(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (hash === 'booth' || hash.startsWith('booth?')) {
        setView('booth');
        setActiveChapterId(null);
        setPendingScrollChapter(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setView('book');
      if (hash && CHAPTER_IDS.has(hash)) {
        setActiveChapterId(hash);
        setPendingScrollChapter(hash);
      } else if (!hash) {
        setActiveChapterId(null);
        setPendingScrollChapter(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Reading progress + active chapter observer in book view
  useEffect(() => {
    if (view !== 'book') {
      setScrollProgress(1);
      return undefined;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);

      if (window.scrollY < 240) {
        setActiveChapterId(null);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapterId(entry.target.id);
          }
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: 0.01 }
    );

    CHAPTERS.forEach((ch) => {
      const node = document.getElementById(ch.id);
      if (node) observer.observe(node);
    });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [view]);

  // Pause ambient room tone when tab is hidden; restore cleanly if still enabled
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        stopAmbientTone();
      } else if (soundEnabled && ambientEnabled) {
        setSoundState({
          enabled: true,
          volume: soundVolume,
          ambient: true,
        });
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [soundEnabled, soundVolume, ambientEnabled]);

  const handleToggleSound = useCallback(() => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setSoundState({
      enabled: next,
      volume: soundVolume,
      ambient: ambientEnabled,
    });
    if (next) {
      playGlassyChime(523.25);
    }
  }, [soundEnabled, soundVolume, ambientEnabled]);

  const handleChangeVolume = useCallback(
    (val) => {
      const numeric = Number(val);
      setSoundVolume(numeric);
      setSoundState({
        enabled: soundEnabled,
        volume: numeric,
        ambient: ambientEnabled,
      });
    },
    [soundEnabled, ambientEnabled]
  );

  const handleToggleAmbient = useCallback(
    (checked) => {
      const nextAmbient = Boolean(checked);
      setAmbientEnabled(nextAmbient);
      setSoundState({
        enabled: soundEnabled,
        volume: soundVolume,
        ambient: nextAmbient,
      });
    },
    [soundEnabled, soundVolume]
  );

  const handleNavigateHome = useCallback(() => {
    setView('book');
    setActiveChapterId(null);
    setPendingScrollChapter(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    playPaperRustle();
  }, []);

  const handleJumpToChapter = useCallback((chapterId) => {
    setView('book');
    setActiveChapterId(chapterId);
    setPendingScrollChapter(chapterId);
    window.history.pushState(null, '', `#${chapterId}`);
    playPaperRustle();
  }, []);

  const handleOpenLetter = useCallback(() => {
    setView('letter');
    setActiveChapterId(null);
    setPendingScrollChapter(null);
    if (window.location.hash !== '#letter') {
      window.history.pushState(null, '', '#letter');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    playPaperRustle();
  }, []);

  const handleOpenBooth = useCallback(() => {
    setView('booth');
    setActiveChapterId(null);
    setPendingScrollChapter(null);
    if (!window.location.hash.startsWith('#booth')) {
      window.history.pushState(null, '', '#booth');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    playPaperRustle();
  }, []);

  const handleBackToBook = useCallback(() => {
    setView('book');
    setActiveChapterId(null);
    setPendingScrollChapter(null);
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'auto' });
    playPaperRustle();
  }, []);

  const handleKeepsakeInteract = useCallback((itemId) => {
    if (itemId === 'peek') {
      playGlassyChime(659.25);
    } else if (itemId === 'envelope') {
      playPaperRustle();
    } else {
      playPencilStroke();
    }
  }, []);

  return (
    <div className="site-shell" data-view={view}>
      <FloralGate
        onUnlock={() => setIsUnlocked(true)}
        onPaperSound={playPaperRustle}
        onChimeSound={playGlassyChime}
        onEnableSoundPrompt={() => {
          if (!soundEnabled) {
            setSoundEnabled(true);
            setSoundState({
              enabled: true,
              volume: soundVolume,
              ambient: ambientEnabled,
            });
          }
        }}
      />
      <div ref={chromeRef} aria-hidden={!isUnlocked || undefined}>
        <AsciiButterflies theme="light" active={isUnlocked} />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        <Header
          activeView={view}
          activeChapterId={activeChapterId}
          scrollProgress={scrollProgress}
          onNavigateHome={handleNavigateHome}
          onJumpToChapter={handleJumpToChapter}
          onOpenLetter={handleOpenLetter}
          onOpenBooth={handleOpenBooth}
          soundEnabled={soundEnabled}
          soundVolume={soundVolume}
          ambientEnabled={ambientEnabled}
          onToggleSound={handleToggleSound}
          onChangeVolume={handleChangeVolume}
          onToggleAmbient={handleToggleAmbient}
        />

        <main id="main-content" className="main-content" tabIndex={-1}>
          <div key={view} className="view-stage">
            {view === 'book' ? (
              <>
                <KeepsakeTable
                  onJumpToChapter={handleJumpToChapter}
                  onOpenLetter={handleOpenLetter}
                  onKeepsakeInteract={handleKeepsakeInteract}
                />

                <div className="chapter-rule" aria-hidden="true">
                  <BotanicalDividerIcon />
                </div>

                <GuidedBook
                  onOpenLetter={handleOpenLetter}
                  onPaperSound={playPaperRustle}
                  onPencilSound={playPencilStroke}
                  onChimeSound={playGlassyChime}
                />
              </>
            ) : view === 'booth' ? (
              <PhotoBooth
                active={isUnlocked}
                onBackToBook={handleBackToBook}
                onOpenLetter={handleOpenLetter}
                onPaperSound={playPaperRustle}
                onChimeSound={playGlassyChime}
              />
            ) : (
              <CorrespondenceRoom
                onBackToBook={handleBackToBook}
                onOpenBooth={handleOpenBooth}
                onPaperSound={playPaperRustle}
                onChimeSound={playGlassyChime}
              />
            )}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
