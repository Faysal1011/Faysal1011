import React, {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useState,
} from 'react';
import {
  HERO_COPY,
  SITE_INFO,
  TABLE_KEEPSAKES,
} from '../data/personalContent';
import {
  FyodorMidoriCameo,
  HeroBotanicalStem,
  LotusSealIcon,
} from './Botanicals';

const KeepsakeTable3D = lazy(() => import('./KeepsakeTable3D'));

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onFailure?.();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function canUseStudio3D() {
  if (typeof window === 'undefined') return false;
  if (window.innerWidth < 840) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
    return false;
  }
  try {
    const testCanvas = document.createElement('canvas');
    return Boolean(
      testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
    );
  } catch {
    return false;
  }
}

export function KeepsakeTable({
  onJumpToChapter,
  onOpenLetter,
  onKeepsakeInteract,
}) {
  const [enable3D, setEnable3D] = useState(false);
  const [preferFlat, setPreferFlat] = useState(false);
  const [threeReady, setThreeReady] = useState(false);
  const [threeFailed, setThreeFailed] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [peekNoteOpen, setPeekNoteOpen] = useState(false);

  useEffect(() => {
    if (!canUseStudio3D()) return undefined;
    const timer = window.setTimeout(() => {
      setEnable3D(true);
    }, 320);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSelect = useCallback(
    (itemId, chapterId) => {
      onKeepsakeInteract?.(itemId);
      if (chapterId === 'correspondence-room') {
        onOpenLetter();
      } else {
        onJumpToChapter(chapterId);
      }
    },
    [onJumpToChapter, onOpenLetter, onKeepsakeInteract]
  );

  const handlePointerMove25D = (e) => {
    if (enable3D && threeReady && !preferFlat) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 3.5, ry: nx * 4.2 });
  };

  const handlePointerLeave25D = () => {
    setTilt({ rx: 0, ry: 0 });
    setHoveredId(null);
  };

  const active3D = enable3D && !preferFlat && !threeFailed;
  const activeItem = TABLE_KEEPSAKES.find((k) => k.id === hoveredId);

  return (
    <section
      className="studio-hero is-settled"
      aria-labelledby="hero-title"
    >
      <div className="hero-editorial-col">
        <div className="hero-topline-row">
          <p className="hero-dateline">{HERO_COPY.dateline}</p>
        </div>

        <h1 id="hero-title" className="hero-display-title">
          {HERO_COPY.titleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>

        <p className="hero-subtitle">{HERO_COPY.subtitle}</p>

        <div className="hero-intro-copy">
          <p>{HERO_COPY.introParagraph}</p>
        </div>

        <div className="hero-actions">
          <button
            type="button"
            className="btn-editorial-primary"
            onClick={() => {
              onKeepsakeInteract?.('start');
              onJumpToChapter('before-it-was-us');
            }}
          >
            {HERO_COPY.primaryAction}
          </button>
          <button
            type="button"
            className="btn-editorial-quiet"
            onClick={() => {
              onKeepsakeInteract?.('envelope');
              onOpenLetter();
            }}
          >
            {HERO_COPY.secondaryAction}
          </button>
        </div>
      </div>

      <div className="hero-table-col">
        <div
          className={`keepsake-table-stage ${active3D && threeReady ? 'has-3d' : ''}`}
          onPointerMove={handlePointerMove25D}
          onPointerLeave={handlePointerLeave25D}
        >
          <HeroBotanicalStem className="table-botanical-stem" />

          <div
            className={`table-surface-25d ${active3D && threeReady ? 'is-hidden-under-3d' : ''}`}
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <button
              type="button"
              className="desk-object desk-sunflower"
              onClick={() => handleSelect('sunflower', 'things-you-made-for-me')}
              onPointerEnter={() => setHoveredId('sunflower')}
              onFocus={() => setHoveredId('sunflower')}
              onBlur={() => setHoveredId(null)}
              aria-label="Go to The first flower — The things you made for me"
            >
              <span className="glass-resin-mount">
                <img
                  src="/assets/personal/preserved-sunflower.webp"
                  alt="Preserved yellow sunflower under clear resin"
                  width="360"
                  height="600"
                />
                <span className="glass-glint" aria-hidden="true" />
              </span>
              <span className="desk-hand-note">the first flower</span>
            </button>

            <button
              type="button"
              className="desk-object desk-starry"
              onClick={() => handleSelect('starry', 'things-we-made')}
              onPointerEnter={() => setHoveredId('starry')}
              onFocus={() => setHoveredId('starry')}
              onBlur={() => setHoveredId(null)}
              aria-label="Go to Starry Night — Things we made"
            >
              <span className="walnut-frame">
                <span className="museum-mat">
                  <img
                    src="/assets/personal/starry-night-painting.jpg"
                    alt="Starry Night painting painted together"
                    width="480"
                    height="360"
                  />
                </span>
              </span>
              <span className="desk-hand-note">Starry Night</span>
            </button>

            <button
              type="button"
              className="desk-object desk-lotus"
              onClick={() => handleSelect('lotus', 'things-you-made-for-me')}
              onPointerEnter={() => setHoveredId('lotus')}
              onFocus={() => setHoveredId('lotus')}
              onBlur={() => setHoveredId(null)}
              aria-label="Go to Sept 28 lotus card — The things you made for me"
            >
              <span className="cardstock-mount">
                <img
                  src="/assets/personal/lotus-popup-card.jpg"
                  alt="Handmade lotus popup card for September 28"
                  width="300"
                  height="400"
                />
              </span>
              <span className="desk-hand-note">Sept 28</span>
            </button>

            <button
              type="button"
              className="desk-object desk-raccoons"
              onClick={() => handleSelect('raccoons', 'fyodor-and-midori')}
              onPointerEnter={() => setHoveredId('raccoons')}
              onFocus={() => setHoveredId('raccoons')}
              onBlur={() => setHoveredId(null)}
              aria-label="Go to Fyodor & Midori"
            >
              <span className="photo-print-mount">
                <img
                  src="/assets/personal/fyodor-and-midori-keyholders.jpeg"
                  alt="Fyodor and Midori matching keyholders"
                  width="400"
                  height="400"
                />
              </span>
              <span className="desk-hand-note">Fyodor &amp; Midori</span>
            </button>

            <button
              type="button"
              className="desk-object desk-envelope"
              onClick={() => handleSelect('envelope', 'correspondence-room')}
              onPointerEnter={() => setHoveredId('envelope')}
              onFocus={() => setHoveredId('envelope')}
              onBlur={() => setHoveredId(null)}
              aria-label={`Open letter for ${SITE_INFO.recipientPetName}`}
            >
              <span className="mini-envelope">
                <span className="mini-envelope-flap" aria-hidden="true" />
                <span className="mini-envelope-seal" aria-hidden="true">
                  <LotusSealIcon size={18} />
                </span>
                <span className="mini-envelope-label">
                  For {SITE_INFO.recipientPetName}
                </span>
              </span>
            </button>
          </div>

          {active3D && (
            <CanvasErrorBoundary onFailure={() => setThreeFailed(true)}>
              <Suspense fallback={null}>
                <KeepsakeTable3D
                  onSelectKeepsake={handleSelect}
                  onHoverChange={setHoveredId}
                  onContextLost={() => setThreeFailed(true)}
                  onReady={() => setThreeReady(true)}
                />
              </Suspense>
            </CanvasErrorBoundary>
          )}

          <div className="table-caption-bar">
            <span className="table-live-hint" aria-live="polite">
              {activeItem
                ? `${activeItem.label} — ${activeItem.subtitle}`
                : HERO_COPY.tableDefaultHint}
            </span>
            {enable3D && !threeFailed && (
              <button
                type="button"
                className="table-mode-switch"
                onClick={() => setPreferFlat((prev) => !prev)}
                aria-pressed={!preferFlat}
              >
                {preferFlat ? '3D view' : 'Flat view'}
              </button>
            )}
          </div>

          <div className="table-raccoon-peek">
            <button
              type="button"
              className="raccoon-peek-btn"
              onClick={() => {
                onKeepsakeInteract?.('peek');
                setPeekNoteOpen((prev) => !prev);
              }}
              aria-expanded={peekNoteOpen}
              aria-label="Fyodor and Midori margin note"
            >
              <FyodorMidoriCameo size={44} />
            </button>
            <span
              className={`raccoon-peek-note ${peekNoteOpen ? 'is-visible' : ''}`}
              aria-hidden={!peekNoteOpen}
            >
              {HERO_COPY.raccoonPeekNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
