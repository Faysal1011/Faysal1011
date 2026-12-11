# SOUND_MAP.md — Procedural Web Audio Foley Palette

All sound is generated procedurally in the browser via the Web Audio API (`src/utils/sound.js`). No external audio files, copyrighted recordings, lyrics, or voice recordings are used.

## Behavior & Accessibility Rules
- **Muted by default:** Starts with `soundEnabled = false` and `ambientEnabled = false`. Never autoplays.
- **Explicit activation:** Audio context initializes and unlocks only after the user explicitly clicks `Sound off` / `Mute` in the header.
- **Persistent controls:** Header displays a persistent toggle (`Sound off` / `Sound on`, or `Mute` / `On` on narrow mobile screens) plus a settings popover (`▾` when enabled) containing a **Master Volume** range slider (`0.00` to `1.00`, default `0.45`) and an optional **Quiet studio room tone** checkbox.
- **Tab visibility handling:** Ambient room tone pauses automatically when `document.hidden` becomes `true` and resumes only if still enabled when the tab returns to focus.
- **Visual parity:** Every interaction works identically with sound off.

## Sound Assets & Triggers

| Sound Voice | Source / Synthesis Method | Trigger(s) |
| --- | --- | --- |
| **Soft Paper Rustle** (`playPaperRustle`) | Original Web Audio procedural pink-filtered noise buffer routed through a sweeping bandpass filter (`920 Hz → 1750 Hz → 760 Hz`, `Q = 1.1`, ~260ms envelope) | Opening or folding the Correspondence Room envelope; clicking the table envelope; jumping between chapters or opening the photo lightbox |
| **Quiet Pencil / Brush Stroke** (`playPencilStroke`) | Original Web Audio procedural noise buffer routed through a high-pass filter (`2200 Hz`, ~140ms dry envelope) | Selecting keepsakes on the Keepsake Table; toggling margin/after-class notes in Chapter 01 and Chapter 03 |
| **Warm Glassy / Celesta Chime** (`playGlassyChime`) | Original Web Audio dual-oscillator harmonic synthesis (sine fundamental + low-level triangle 2× octave partial, ~650ms exponential decay) | Enabling sound (`523.25 Hz`); opening the Fyodor & Midori observation or table-edge cameo (`587.33 Hz` / `659.25 Hz`); finishing the envelope reveal (`659.25 Hz`) |
| **Quiet Studio Room Tone** (`startAmbientTone`) | Optional ultra-low-gain warm harmonic pair (`196 Hz` + `293.66 Hz` sine oscillators through a `340 Hz` low-pass filter, capped at `0.032 × masterVolume`) | Opt-in checkbox inside the sound settings popover while sound is unmuted |
