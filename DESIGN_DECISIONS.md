# DESIGN_DECISIONS.md — THE THINGS WE KEPT

## 1. Art Direction & Narrative Shift
The previous build separated the site into an index list of seven look-alike rows (`ExhibitionIndex`) and isolated chapter pages (`CollectionView`), relied on pill-shaped buttons throughout (`border-radius: 999px`), used remote Google Fonts, and used generic collage cards in the hero.

This redesign reframes the site as an **independent art book and sunlit keepsake atelier** authored by Faysal for Maliha:
- **Guided publication flow + quiet drawer navigation:** All seven chapters unfold sequentially as varied editorial spreads (`GuidedBook.jsx`), while the `Contents` drawer, URL hash synchronization (`#before-it-was-us` through `#still-on-our-list`, plus `#letter`), and the interactive Keepsake Table allow jumping directly to any section in any order.
- **Material & colour palette:** Cotton-rag paper white (`#fcfbf7`) and warm ivory (`#f5f0e6`) dominate, paired with ink charcoal (`#1f1e1b`) and colour moments drawn directly from the real objects: sunflower amber (`#d99c22`), lotus pond watery blue (`#e2eff8` / `#2c5b82`), Starry Night ultramarine (`#234982`), dusty rose (`#a96069`), muted sage (`#526b52`), and restrained terracotta (`#a3583f`).
- **Self-hosted typography (3 families max):**
  1. `Cormorant Garamond` (`@fontsource/cormorant-garamond`) for editorial display titles, drop caps, and the Correspondence Room letter.
  2. `Instrument Sans` (`@fontsource/instrument-sans`) for readable narrative prose and quiet UI controls (comfortable at 16px on 360px–390px phones).
  3. `Caveat` (`@fontsource/caveat`) strictly for short handwritten margin annotations, photo captions, and `"For Boka"` on the envelope.
  Remote Google Fonts `<link>` tags were removed from `index.html` so rendering never blocks on external font servers.
- **No pill clutter & no repeated card grids:** Replaced pill buttons with subtle rectangular hairline rules (`border-radius: 2px`), translucent tracing-paper notes (`backdrop-filter: blur(6px)`), uncropped photo mounts with click-to-inspect lightbox zoom, a cotton-white literary magazine page for Chapter 06 (`The person you are`), and ruled notebook paper for Chapter 07 (`Still on our list`).
- **Exact voice & untouched letter:** Preserved every user-approved paragraph verbatim in `src/data/collections.js` and left `LETTER.md` and `src/data/letter.js` untouched.

## 2. Skills Applied & Scope Choices

### Emil Kowalski Design Engineering (`emil-design-eng`) — Applied as Primary UI & Motion Guide
- Applied the animation decision framework: custom `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` and `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` curves; UI transitions kept under 300ms; `:active { transform: scale(0.97); }` press feedback on interactive controls; hover effects gated behind `@media (hover: hover) and (pointer: fine)`; no `scale(0)` entrances; no `transition: all`; no layout-thrashing `margin`/`padding`/`height` transitions.
- Replaced the Correspondence Room envelope's `margin-top` layout transition with GPU-composited `transform` and `opacity` + 3D `translateZ` stacking so the stationery sheet rises cleanly between the envelope pocket and unfolded top flap.

### 3D Web Experience (`3d-web-experience`) — Applied to One Signature Hero Scene
- Built one focused procedural Three.js scene (`src/components/KeepsakeTable3D.jsx`) representing the **sunlit studio Keepsake Table** with:
  - The preserved sunflower encased under a bevelled translucent glass/resin prism (`MeshPhysicalMaterial`).
  - A walnut-and-ivory framed crop of the joint Starry Night painting.
  - Raised cardstock mounts for the September 28 lotus popup card and the Fyodor & Midori photo print.
  - A folded linen envelope with a dusty-rose lotus seal (`For Boka · Dec 11, 2026`).
- **Reliability & fallback guardrails:**
  - The 2.5D CSS Studio Keepsake Table (`src/components/KeepsakeTable.jsx`) paints immediately with zero bundle delay and serves mobile (`< 840px`), `prefers-reduced-motion: reduce`, low-power devices (`hardwareConcurrency <= 2`), and any WebGL failure/context loss.
  - `KeepsakeTable3D.jsx` is lazy-loaded via `React.lazy` + `Suspense` + `CanvasErrorBoundary` after initial paint, capped at `DPR <= 1.5`, pauses `requestAnimationFrame` when offscreen (`IntersectionObserver`) or hidden (`document.hidden`), uses stationary camera + subtle spring-damped pointer parallax (no scroll-hijacking `OrbitControls`, no continuous floating), and mirrors all five objects in an accessible DOM strip below the table.

### HyperFrames (`hyperframes`) — Applied to a Standalone 12s Keepsake Teaser
- Built a separate, quiet, art-directed 12-second `1920×1080` (`30 fps`) keepsake teaser in `teaser/` (outside the website UI so the interactive publication stays focused and free of autoplay video) showcasing the preserved sunflower, September 28 lotus pond card, Starry Night painting, Fyodor & Midori from MR. DIY, and the **THE THINGS WE KEPT** title card, rendered via HyperFrames to `teaser/teaser.mp4` (`5.0 MB`, `check --json` passed with 0 errors and 0 warnings).
- `brag` promotional launch copy was intentionally excluded so the personal tone remains authentic.
