import React, { useEffect, useRef, useState } from 'react';
import { CHAPTERS, GUIDED_BOOK_COPY } from '../data/personalContent';
import {
  BotanicalDividerIcon,
  BotanicalMotif,
  FyodorMidoriCameo,
} from './Botanicals';
import { useReveal } from '../utils/useReveal';
import { trapFocusInContainer } from '../utils/focusTrap';
import WaterLily from './WaterLily';

function EditorialImage({
  src,
  alt,
  caption,
  width,
  height,
  className = '',
  onInspect,
  glassEffect = false,
}) {
  const [ref, revealed] = useReveal();
  const triggerRef = useRef(null);

  return (
    <figure
      ref={ref}
      className={`editorial-figure reveal-image ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`figure-zoom-trigger ${glassEffect ? 'has-glass-sheen' : ''}`}
        onClick={() => onInspect?.({ src, alt, caption }, triggerRef.current)}
        aria-label={`Inspect ${alt}`}
      >
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        {glassEffect && <span className="figure-glass-glint" aria-hidden="true" />}
      </button>
      {caption && <figcaption className="photo-caption">{caption}</figcaption>}
    </figure>
  );
}

function RevealedGroup({ className = '', children }) {
  const [ref, revealed] = useReveal();
  return (
    <div
      ref={ref}
      className={`${className} reveal-block ${revealed ? 'is-revealed' : ''}`}
    >
      {children}
    </div>
  );
}

function Paragraphs({ items }) {
  return items.map((text, idx) => (
    <p key={idx} className="story-paragraph">
      {text}
    </p>
  ));
}

function ChapterHeading({ chapter }) {
  return (
    <header className="chapter-banner">
      <div className="chapter-meta-row">
        <span className="chapter-numeral">{chapter.dateLabel}</span>
        <span className="kula-medallion-badge">
          <BotanicalMotif type={chapter.motif} size={22} />
        </span>
      </div>
      <h2 id={`heading-${chapter.id}`} className="chapter-heading">
        {chapter.title}
      </h2>
    </header>
  );
}

export function GuidedBook({
  onOpenLetter,
  onPaperSound,
  onPencilSound,
  onChimeSound,
}) {
  const [openNotes, setOpenNotes] = useState({});
  const [inspectedPhoto, setInspectedPhoto] = useState(null);
  const closeBtnRef = useRef(null);
  const lightboxRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    if (!inspectedPhoto) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Tab') {
        trapFocusInContainer(e, lightboxRef.current);
        return;
      }
      if (e.key === 'Escape') {
        setInspectedPhoto(null);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      requestAnimationFrame(() => {
        returnFocusRef.current?.focus?.({ preventScroll: true });
        returnFocusRef.current = null;
      });
    };
  }, [inspectedPhoto]);

  const toggleNote = (id) => {
    setOpenNotes((prev) => {
      const next = !prev[id];
      if (next) {
        onPencilSound?.();
      }
      return { ...prev, [id]: next };
    });
  };

  const handleInspect = (photo, triggerEl) => {
    returnFocusRef.current = triggerEl || null;
    onPaperSound?.();
    setInspectedPhoto(photo);
  };

  const [c1, c2, c3, c4, c5, c6] = CHAPTERS;

  return (
    <div className="guided-book">
      {/* Chapter 01 — Before it was us */}
      <section
        id={c1.id}
        className="book-chapter chapter-early"
        aria-labelledby={`heading-${c1.id}`}
      >
        <ChapterHeading chapter={c1} />
        <RevealedGroup className="spread-early">
          <EditorialImage
            src={c1.entries[0].image}
            alt={c1.entries[0].alt}
            caption={c1.entries[0].caption}
            width={c1.entries[0].width}
            height={c1.entries[0].height}
            className="frame-orientation"
            onInspect={handleInspect}
          />
          <div className="story-column">
            <h3 className="story-subheading">{c1.entries[0].title}</h3>
            <Paragraphs items={c1.entries[0].paragraphs} />
            <aside className="vellum-note" aria-label="Note">
              <span className="vellum-hand-label">dec 11, 2025</span>
              <p>{c1.entries[0].note}</p>
            </aside>

            {c1.discovery && (
              <div className="quiet-disclosure">
                <button
                  type="button"
                  className="disclosure-btn"
                  aria-expanded={Boolean(openNotes[c1.discovery.id])}
                  onClick={() => toggleNote(c1.discovery.id)}
                >
                  {openNotes[c1.discovery.id]
                    ? c1.discovery.closeLabel || 'Hide note'
                    : c1.discovery.buttonLabel}
                </button>
                <div className={`disclosure-panel ${openNotes[c1.discovery.id] ? 'is-open' : ''}`}>
                  <div className="disclosure-panel-inner">
                    <p className="disclosure-body">
                      <strong>{c1.discovery.title}:</strong> {c1.discovery.text}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </RevealedGroup>
      </section>

      <div className="chapter-rule" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>

      {/* Chapter 02 — The things you made for me */}
      <section
        id={c2.id}
        className="book-chapter chapter-made-for-me"
        aria-labelledby={`heading-${c2.id}`}
      >
        <ChapterHeading chapter={c2} />

        <RevealedGroup className="spread-sunflower">
          <EditorialImage
            src={c2.entries[0].image}
            alt={c2.entries[0].alt}
            caption={c2.entries[0].caption}
            width={c2.entries[0].width}
            height={c2.entries[0].height}
            className="frame-sunflower"
            glassEffect
            onInspect={handleInspect}
          />
          <div className="story-column">
            <span className="material-label">
              {c2.entries[0].materialLabel || 'In clear resin'}
            </span>
            <h3 className="story-subheading">{c2.entries[0].title}</h3>
            <Paragraphs items={c2.entries[0].paragraphs} />
          </div>
        </RevealedGroup>

        <RevealedGroup className="spread-lotus-pond">
          <div className="story-column">
            <span className="material-label material-label--pond">
              {c2.entries[1].materialLabel || 'September 28'}
            </span>
            <h3 className="story-subheading">{c2.entries[1].title}</h3>
            <Paragraphs items={c2.entries[1].paragraphs} />
          </div>
          <EditorialImage
            src={c2.entries[1].image}
            alt={c2.entries[1].alt}
            caption={c2.entries[1].caption}
            width={c2.entries[1].width}
            height={c2.entries[1].height}
            className="frame-lotus"
            onInspect={handleInspect}
          />
        </RevealedGroup>

        <RevealedGroup className="spread-certificate">
          <div className="certificate-intro">
            <h3 className="story-subheading">{c2.entries[2].title}</h3>
            <Paragraphs items={c2.entries[2].paragraphs} />
          </div>
          <EditorialImage
            src={c2.entries[2].image}
            alt={c2.entries[2].alt}
            caption={c2.entries[2].caption}
            width={c2.entries[2].width}
            height={c2.entries[2].height}
            className="frame-certificate"
            onInspect={handleInspect}
          />
        </RevealedGroup>

        <RevealedGroup className="spread-bag">
          <EditorialImage
            src={c2.entries[3].image}
            alt={c2.entries[3].alt}
            caption={c2.entries[3].caption}
            width={c2.entries[3].width}
            height={c2.entries[3].height}
            className="frame-bag"
            onInspect={handleInspect}
          />
          <div className="story-column">
            <h3 className="story-subheading">{c2.entries[3].title}</h3>
            <Paragraphs items={c2.entries[3].paragraphs} />
          </div>
        </RevealedGroup>

        <RevealedGroup className="spread-crafts-pair">
          {c2.entries.slice(4).map((piece) => (
            <div key={piece.id} className="craft-piece">
              <EditorialImage
                src={piece.image}
                alt={piece.alt}
                caption={piece.caption}
                width={piece.width}
                height={piece.height}
                onInspect={handleInspect}
              />
              <h3 className="craft-title">{piece.title}</h3>
              {piece.paragraphs && <Paragraphs items={piece.paragraphs} />}
            </div>
          ))}
        </RevealedGroup>
      </section>

      <div className="chapter-rule" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>

      {/* Chapter 03 — Fyodor & Midori */}
      <section
        id={c3.id}
        className="book-chapter chapter-raccoons"
        aria-labelledby={`heading-${c3.id}`}
      >
        <ChapterHeading chapter={c3} />
        <RevealedGroup className="spread-raccoons">
          <EditorialImage
            src={c3.entries[0].image}
            alt={c3.entries[0].alt}
            caption={c3.entries[0].caption}
            width={c3.entries[0].width}
            height={c3.entries[0].height}
            className="frame-raccoons"
            onInspect={handleInspect}
          />
          <div className="story-column">
            <div className="raccoon-cameo-header">
              <FyodorMidoriCameo size={68} />
            </div>
            <h3 className="story-subheading">{c3.entries[0].title}</h3>
            <Paragraphs items={c3.entries[0].paragraphs} />

            <dl className="raccoons-pair-list">
              {c3.entries[0].identities.map((item) => (
                <div key={item.name} className="raccoons-pair-item">
                  <dt>{item.name}</dt>
                  <dd>{item.note}</dd>
                </div>
              ))}
            </dl>

            {c3.discovery && (
              <div className="quiet-disclosure">
                <button
                  type="button"
                  className="disclosure-btn"
                  aria-expanded={Boolean(openNotes[c3.discovery.id])}
                  onClick={() => {
                    onChimeSound?.(587.33);
                    toggleNote(c3.discovery.id);
                  }}
                >
                  {openNotes[c3.discovery.id]
                    ? c3.discovery.closeLabel || 'Hide note'
                    : c3.discovery.buttonLabel}
                </button>
                <div className={`disclosure-panel ${openNotes[c3.discovery.id] ? 'is-open' : ''}`}>
                  <div className="disclosure-panel-inner">
                    <p className="disclosure-body">
                      <strong>{c3.discovery.title}:</strong> {c3.discovery.text}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </RevealedGroup>
      </section>

      <div className="chapter-rule" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>

      {/* Chapter 04 — Things we made (and attempted) */}
      <section
        id={c4.id}
        className="book-chapter chapter-studio"
        aria-labelledby={`heading-${c4.id}`}
      >
        <ChapterHeading chapter={c4} />

        <RevealedGroup className="spread-starry">
          <EditorialImage
            src={c4.entries[0].image}
            alt={c4.entries[0].alt}
            caption={c4.entries[0].caption}
            width={c4.entries[0].width}
            height={c4.entries[0].height}
            className="frame-starry"
            onInspect={handleInspect}
          />
          <div className="story-column starry-story-note">
            <h3 className="story-subheading">{c4.entries[0].title}</h3>
            <Paragraphs items={c4.entries[0].paragraphs} />
          </div>
        </RevealedGroup>

        <RevealedGroup className="spread-studio-duo">
          <div className="craft-piece">
            <EditorialImage
              src={c4.entries[1].image}
              alt={c4.entries[1].alt}
              caption={c4.entries[1].caption}
              width={c4.entries[1].width}
              height={c4.entries[1].height}
              onInspect={handleInspect}
            />
            <h3 className="craft-title">{c4.entries[1].title}</h3>
            {c4.entries[1].paragraphs && <Paragraphs items={c4.entries[1].paragraphs} />}
          </div>

          <div className="studio-college-strip">
            <h3 className="story-subheading">{c4.entries[2].title}</h3>
            <div className="college-two-col">
              <Paragraphs items={c4.entries[2].paragraphs} />
            </div>
          </div>
        </RevealedGroup>
      </section>

      <div className="chapter-rule" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>

      {/* Chapter 05 — That Friday at Brutown */}
      <section
        id={c5.id}
        className="book-chapter chapter-brutown"
        aria-labelledby={`heading-${c5.id}`}
      >
        <ChapterHeading chapter={c5} />
        <RevealedGroup className="spread-brutown">
          <EditorialImage
            src={c5.entries[0].image}
            alt={c5.entries[0].alt}
            caption={c5.entries[0].caption}
            width={c5.entries[0].width}
            height={c5.entries[0].height}
            className="frame-brutown"
            onInspect={handleInspect}
          />
          <div className="brutown-prose-panel">
            <span className="material-label material-label--rose">
              {c5.entries[0].materialLabel || 'Shantinagar · Eid afternoon'}
            </span>
            <h3 className="story-subheading">{c5.entries[0].title}</h3>
            <Paragraphs items={c5.entries[0].paragraphs} />
          </div>
        </RevealedGroup>
      </section>

      <div className="chapter-rule" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>

      {/* Chapter 06 — Still on our list */}
      <section
        id={c6.id}
        className="book-chapter chapter-ahead"
        aria-labelledby={`heading-${c6.id}`}
      >
        <ChapterHeading chapter={c6} />
        <RevealedGroup className="spread-notebook">
          {c6.entries.map((entry) => (
            <div key={entry.id} className="notebook-block">
              <h3 className="story-subheading">{entry.title}</h3>
              <Paragraphs items={entry.paragraphs} />
            </div>
          ))}

          <WaterLily onWaterSound={onChimeSound} onBloomSound={onChimeSound} />

          <div className="notebook-closing">
            <p className="notebook-closing-note">
              {GUIDED_BOOK_COPY.closingNote}
            </p>
            <button
              type="button"
              className="btn-editorial-primary"
              onClick={() => {
                onChimeSound?.(659.25);
                onOpenLetter();
              }}
            >
              {GUIDED_BOOK_COPY.closingAction}
            </button>
          </div>
        </RevealedGroup>
      </section>

      {/* Photo Inspection Lightbox */}
      {inspectedPhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={inspectedPhoto.alt}
          onClick={() => setInspectedPhoto(null)}
        >
          <div
            ref={lightboxRef}
            className="lightbox-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-close"
              onClick={() => setInspectedPhoto(null)}
            >
              Close ×
            </button>
            <img src={inspectedPhoto.src} alt={inspectedPhoto.alt} />
            {inspectedPhoto.caption && (
              <p className="lightbox-caption">{inspectedPhoto.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
