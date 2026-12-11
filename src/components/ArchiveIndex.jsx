import React from 'react';
import {
  BotanicalDividerIcon,
  HeroBotanicalStem,
} from './Botanicals';
import { ExhibitionIndex } from './ExhibitionIndex';

export function ArchiveIndex({ collections, onSelectCollection, onOpenLetter }) {
  return (
    <div>
      <section className="editorial-cover" aria-labelledby="cover-title">
        <div className="cover-copy">
          <p className="cover-issue-line enter-stagger-1">
            Dec 11, 2025 — Dec 11, 2026 · For Maliha
          </p>

          <h1 id="cover-title" className="cover-display-title enter-stagger-1">
            <span className="title-line">THE THINGS</span>
            <span className="title-line">WE KEPT</span>
          </h1>

          <p className="cover-subtitle enter-stagger-2">
            A year of little things I don&apos;t want to forget.
          </p>

          <div className="cover-intro enter-stagger-2">
            <p>
              I started this because I kept coming back to the same things: a sunflower you
              gave me, the lotus card you made for my birthday, two raccoons from MR. DIY,
              the painting we made, and that Friday at Brutown.
            </p>
            <p>
              I didn&apos;t want to arrange them into a perfect timeline. I just wanted
              somewhere to keep them.
            </p>
          </div>

          <div className="cover-actions enter-stagger-3">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onSelectCollection(collections[0].id)}
            >
              Start here
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onOpenLetter}
            >
              Read my letter
            </button>
          </div>
        </div>

        <div className="hero-collage enter-stagger-2" aria-label="Selected keepsakes">
          <HeroBotanicalStem className="hero-botanical-accent" />

          <div className="hero-collage-col hero-collage-col--tall">
            <button
              type="button"
              className="hero-pin hero-pin--sunflower"
              onClick={() => onSelectCollection('things-worth-preserving')}
              aria-label="Open The flower I couldn't throw away"
            >
              <img
                src="/assets/personal/preserved-sunflower.webp"
                alt="The preserved yellow sunflower you gave me"
              />
              <span className="hero-annotation">the first flower</span>
            </button>
          </div>

          <div className="hero-collage-col hero-collage-col--stack">
            <button
              type="button"
              className="hero-pin hero-pin--starry"
              onClick={() => onSelectCollection('the-things-we-made')}
              aria-label="Open Things we made (and attempted)"
            >
              <img
                src="/assets/personal/starry-night-painting.png"
                alt="Starry Night painting we painted together"
              />
              <span className="hero-annotation">Starry Night</span>
            </button>

            <div className="hero-collage-subpair">
              <button
                type="button"
                className="hero-pin hero-pin--lotus"
                onClick={() => onSelectCollection('things-worth-preserving')}
                aria-label="Open The lotus card in collection 02"
              >
                <img
                  src="/assets/personal/lotus-popup-card.png"
                  alt="Handmade lotus popup card for September 28"
                />
                <span className="hero-annotation">Sept 28</span>
              </button>

              <button
                type="button"
                className="hero-pin hero-pin--eid"
                onClick={() => onSelectCollection('a-friday-in-red')}
                aria-label="Open That Friday at Brutown"
              >
                <img
                  src="/assets/personal/eid-day-photo.webp"
                  alt="Eid day in matching red outfits"
                />
                <span className="hero-annotation">Brutown</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="alpana-divider" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>

      <ExhibitionIndex
        collections={collections}
        onSelectCollection={onSelectCollection}
      />
    </div>
  );
}
