import React, { useState } from 'react';
import { BotanicalDividerIcon, BotanicalMotif, FyodorMidoriCameo } from './Botanicals';
import { useReveal } from '../utils/useReveal';

function NaturalPhoto({ src, alt, caption, className = '' }) {
  const [ref, revealed] = useReveal();
  return (
    <figure
      ref={ref}
      className={`clean-photo-frame reveal-image ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption className="photo-caption">{caption}</figcaption>}
    </figure>
  );
}

function RevealedSection({ className = '', children }) {
  const [ref, revealed] = useReveal();
  return (
    <div ref={ref} className={`${className} reveal-block ${revealed ? 'is-revealed' : ''}`}>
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

export function CollectionView({
  collection,
  prevCollection,
  nextCollection,
  onSelectCollection,
  onBackToIndex,
  onOpenLetter,
  onPlayChime,
}) {
  const [openDiscoveries, setOpenDiscoveries] = useState({});

  const toggleDiscovery = (id) => {
    setOpenDiscoveries((prev) => {
      const nextState = !prev[id];
      if (nextState) {
        onPlayChime(587.33);
      }
      return { ...prev, [id]: nextState };
    });
  };

  const renderByCollection = () => {
    switch (collection.id) {
      case 'before-we-knew': {
        const entry = collection.entries[0];
        return (
          <section className="split-portrait-story enter-stagger-2" aria-labelledby={`entry-${entry.id}`}>
            <NaturalPhoto
              src={entry.image}
              alt={entry.alt}
              caption={entry.caption}
              className="photo-portrait-tall"
            />
            <div className="story-column">
              <h2 id={`entry-${entry.id}`} className="story-heading">
                {entry.title}
              </h2>
              <Paragraphs items={entry.paragraphs} />
              {entry.note && <p className="margin-note-block">{entry.note}</p>}
            </div>
          </section>
        );
      }

      case 'things-worth-preserving': {
        const [sunflower, lotus, certificate, bag] = collection.entries;
        return (
          <div className="keepsakes-layout">
            {/* 1. Sunflower — tall vertical portrait paired cleanly without heavy padding */}
            <RevealedSection className="keepsake-sunflower-row">
              <NaturalPhoto
                src={sunflower.image}
                alt={sunflower.alt}
                caption={sunflower.caption}
                className="photo-sunflower-natural"
              />
              <div className="story-column">
                <div className="story-kicker-icon">
                  <BotanicalMotif type="sunflower" size={24} />
                </div>
                <h2 id={`entry-${sunflower.id}`} className="story-heading">
                  {sunflower.title}
                </h2>
                <Paragraphs items={sunflower.paragraphs} />
              </div>
            </RevealedSection>

            {/* 2. Lotus card — distinct soft-sage framed treatment */}
            <RevealedSection className="keepsake-lotus-row">
              <div className="story-column">
                <div className="story-kicker-icon">
                  <BotanicalMotif type="lotus" size={24} />
                </div>
                <h2 id={`entry-${lotus.id}`} className="story-heading">
                  {lotus.title}
                </h2>
                <Paragraphs items={lotus.paragraphs} />
              </div>
              <NaturalPhoto
                src={lotus.image}
                alt={lotus.alt}
                caption={lotus.caption}
                className="photo-lotus-mount"
              />
            </RevealedSection>

            {/* 3. Certificate of Appreciation — full-width prominent untouched artwork */}
            <RevealedSection className="keepsake-certificate-block">
              <div className="certificate-header">
                <h2 id={`entry-${certificate.id}`} className="story-heading">
                  {certificate.title}
                </h2>
                <Paragraphs items={certificate.paragraphs} />
              </div>
              <NaturalPhoto
                src={certificate.image}
                alt={certificate.alt}
                caption={certificate.caption}
                className="photo-certificate-full"
              />
            </RevealedSection>

            {/* 4. Bag detail — portrait photo paired simply */}
            <RevealedSection className="keepsake-bag-row">
              <NaturalPhoto
                src={bag.image}
                alt={bag.alt}
                caption={bag.caption}
                className="photo-portrait-compact"
              />
              <div className="story-column">
                <h2 id={`entry-${bag.id}`} className="story-heading">
                  {bag.title}
                </h2>
                <Paragraphs items={bag.paragraphs} />
              </div>
            </RevealedSection>
          </div>
        );
      }

      case 'two-unusual-specimens': {
        const entry = collection.entries[0];
        return (
          <section className="raccoons-layout enter-stagger-2" aria-labelledby={`entry-${entry.id}`}>
            <NaturalPhoto
              src={entry.image}
              alt={entry.alt}
              caption={entry.caption}
              className="photo-square-feature"
            />
            <div className="story-column">
              <div className="raccoons-cameo-row">
                <FyodorMidoriCameo size={72} />
              </div>
              <h2 id={`entry-${entry.id}`} className="story-heading">
                {entry.title}
              </h2>
              <Paragraphs items={entry.paragraphs} />

              <dl className="raccoons-roster">
                {entry.identities.map((item) => (
                  <div key={item.name} className="raccoons-roster-item">
                    <dt>{item.name}</dt>
                    <dd>{item.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        );
      }

      case 'the-things-we-made': {
        const [starry, playdough, cat, bouquet, campus] = collection.entries;
        return (
          <div className="studio-asymmetric">
            <RevealedSection className="studio-row-top">
              <div className="studio-piece-wide">
                <NaturalPhoto
                  src={starry.image}
                  alt={starry.alt}
                  caption={starry.caption}
                />
                <h2 id={`entry-${starry.id}`} className="story-heading" style={{ marginTop: '0.85rem' }}>
                  {starry.title}
                </h2>
                <Paragraphs items={starry.paragraphs} />
              </div>

              <div className="studio-piece-side">
                <NaturalPhoto
                  src={playdough.image}
                  alt={playdough.alt}
                  caption={playdough.caption}
                />
                <h2 id={`entry-${playdough.id}`} className="story-heading" style={{ marginTop: '0.85rem' }}>
                  {playdough.title}
                </h2>
                <Paragraphs items={playdough.paragraphs} />
              </div>
            </RevealedSection>

            <RevealedSection className="studio-row-bottom">
              <div className="studio-piece-craft">
                <NaturalPhoto
                  src={bouquet.image}
                  alt={bouquet.alt}
                  caption={bouquet.caption}
                />
                <h2 id={`entry-${bouquet.id}`} className="story-heading" style={{ marginTop: '0.85rem' }}>
                  {bouquet.title}
                </h2>
                <Paragraphs items={bouquet.paragraphs} />
              </div>

              <div className="studio-piece-craft">
                <NaturalPhoto
                  src={cat.image}
                  alt={cat.alt}
                  caption={cat.caption}
                />
                <h2 id={`entry-${cat.id}`} className="story-heading" style={{ marginTop: '0.85rem' }}>
                  {cat.title}
                </h2>
                <Paragraphs items={cat.paragraphs} />
              </div>

              <div className="studio-campus-note">
                <h2 id={`entry-${campus.id}`} className="story-heading">
                  {campus.title}
                </h2>
                <Paragraphs items={campus.paragraphs} />
              </div>
            </RevealedSection>
          </div>
        );
      }

      case 'a-friday-in-red': {
        const entry = collection.entries[0];
        return (
          <section className="brutown-spread enter-stagger-2" aria-labelledby={`entry-${entry.id}`}>
            <NaturalPhoto
              src={entry.image}
              alt={entry.alt}
              caption={entry.caption}
              className="photo-brutown-large"
            />
            <div className="story-column brutown-story">
              <div className="story-kicker-icon">
                <BotanicalMotif type="lotus" size={24} />
              </div>
              <h2 id={`entry-${entry.id}`} className="story-heading">
                {entry.title}
              </h2>
              <Paragraphs items={entry.paragraphs} />
            </div>
          </section>
        );
      }

      case 'person-behind-the-pages': {
        const entry = collection.entries[0];
        return (
          <section className="magazine-essay enter-stagger-2" aria-labelledby={`entry-${entry.id}`}>
            <div className="magazine-columns">
              <div className="magazine-lead">
                <p className="magazine-dropcap-intro">
                  {entry.paragraphs[0]}
                </p>
              </div>
              <div className="magazine-aside">
                <h2 id={`entry-${entry.id}`} className="story-heading">
                  {entry.title}
                </h2>
                <p className="story-paragraph">{entry.paragraphs[1]}</p>
                {entry.note && (
                  <p className="magazine-footnote">{entry.note}</p>
                )}
              </div>
            </div>
          </section>
        );
      }

      case 'things-that-havent-happened-yet':
        return (
          <div className="notebook-sheet enter-stagger-2">
            {collection.entries.map((entry) => (
              <section key={entry.id} className="notebook-entry" aria-labelledby={`entry-${entry.id}`}>
                <h2 id={`entry-${entry.id}`} className="story-heading">
                  {entry.title}
                </h2>
                <Paragraphs items={entry.paragraphs} />
              </section>
            ))}

            <div className="notebook-open-end">
              <p className="notebook-open-caption">
                The rest of the pages are intentionally blank. Whenever you&apos;re ready, my letter is waiting next door.
              </p>
              <button type="button" className="btn-secondary" onClick={onOpenLetter}>
                Read my letter →
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <article aria-labelledby="collection-title">
      <div className="collection-nav-bar">
        <button type="button" className="back-link" onClick={onBackToIndex}>
          ← Back to contents
        </button>

        <div className="collection-pager">
          {prevCollection && (
            <button
              type="button"
              className="back-link"
              onClick={() => onSelectCollection(prevCollection.id)}
            >
              ← {prevCollection.number}
            </button>
          )}
          {nextCollection && (
            <button
              type="button"
              className="back-link"
              onClick={() => onSelectCollection(nextCollection.id)}
            >
              {nextCollection.number} →
            </button>
          )}
        </div>
      </div>

      <header className="chapter-header enter-stagger-1">
        <div className="chapter-header-top">
          <span className="chapter-number">{collection.number} / 07</span>
          <BotanicalMotif type={collection.motif} size={26} />
        </div>
        <h1 id="collection-title" className="chapter-title">
          {collection.title}
        </h1>
      </header>

      {renderByCollection()}

      {collection.discovery && (
        <div className="discovery-box">
          <button
            type="button"
            className="discovery-trigger"
            aria-expanded={Boolean(openDiscoveries[collection.discovery.id])}
            onClick={() => toggleDiscovery(collection.discovery.id)}
          >
            {openDiscoveries[collection.discovery.id]
              ? `Hide note`
              : collection.discovery.buttonLabel}
          </button>

          {openDiscoveries[collection.discovery.id] && (
            <div className="discovery-reveal">
              <strong>{collection.discovery.title}:</strong> {collection.discovery.text}
            </div>
          )}
        </div>
      )}

      <div className="alpana-divider" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>
    </article>
  );
}
