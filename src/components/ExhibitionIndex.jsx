import React from 'react';
import { BotanicalMotif, FyodorMidoriCameo } from './Botanicals';
import { useReveal } from '../utils/useReveal';

function ContentsEntry({ col, onSelectCollection, variantClass, children }) {
  const [ref, revealed] = useReveal();

  return (
    <button
      ref={ref}
      type="button"
      className={`contents-entry ${variantClass} reveal-block ${revealed ? 'is-revealed' : ''}`}
      onClick={() => onSelectCollection(col.id)}
    >
      {children}
    </button>
  );
}

export function ExhibitionIndex({ collections, onSelectCollection }) {
  return (
    <section aria-labelledby="index-heading">
      <div className="index-header">
        <div>
          <h2 id="index-heading" className="section-heading">
            A few things I wanted to remember.
          </h2>
          <p className="section-note">
            Open these in any order. I kept the ones I couldn&apos;t stop thinking about.
          </p>
        </div>
      </div>

      <div className="contents-list">
        {collections.map((col) => {
          if (col.id === 'before-we-knew') {
            return (
              <ContentsEntry
                key={col.id}
                col={col}
                onSelectCollection={onSelectCollection}
                variantClass="contents-entry--early"
              >
                <div className="contents-thumb-portrait">
                  <img
                    src="/assets/personal/early-days-photo-as-described-by-user.png"
                    alt="Orientation day at Daffodil Polytechnic"
                    loading="lazy"
                  />
                </div>
                <div className="contents-copy">
                  <span className="contents-num">{col.number}</span>
                  <h3 className="contents-title">{col.title}</h3>
                  <p className="contents-summary">{col.summary}</p>
                  <span className="contents-link">
                    Read <span className="contents-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </ContentsEntry>
            );
          }

          if (col.id === 'things-worth-preserving') {
            return (
              <ContentsEntry
                key={col.id}
                col={col}
                onSelectCollection={onSelectCollection}
                variantClass="contents-entry--flowers"
              >
                <div className="contents-copy">
                  <span className="contents-num">{col.number}</span>
                  <h3 className="contents-title">{col.title}</h3>
                  <p className="contents-summary">{col.summary}</p>
                  <span className="contents-link">
                    Open <span className="contents-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
                <div className="contents-keepsake-strip" aria-hidden="true">
                  <img
                    className="strip-tall"
                    src="/assets/personal/preserved-sunflower.webp"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className="strip-portrait"
                    src="/assets/personal/lotus-popup-card.png"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className="strip-wide"
                    src="/assets/personal/certificate-of-appreciation.png"
                    alt=""
                    loading="lazy"
                  />
                </div>
              </ContentsEntry>
            );
          }

          if (col.id === 'two-unusual-specimens') {
            return (
              <ContentsEntry
                key={col.id}
                col={col}
                onSelectCollection={onSelectCollection}
                variantClass="contents-entry--raccoons"
              >
                <div className="contents-raccoons-media">
                  <img
                    src="/assets/personal/fyodor-and-midori-keyholders.jpeg"
                    alt="Fyodor and Midori keyholders"
                    loading="lazy"
                  />
                </div>
                <div className="contents-copy">
                  <div className="contents-num-row">
                    <span className="contents-num">{col.number}</span>
                    <FyodorMidoriCameo size={54} />
                  </div>
                  <h3 className="contents-title">{col.title}</h3>
                  <p className="contents-summary">{col.summary}</p>
                  <span className="contents-link">
                    Open <span className="contents-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </ContentsEntry>
            );
          }

          if (col.id === 'the-things-we-made') {
            return (
              <ContentsEntry
                key={col.id}
                col={col}
                onSelectCollection={onSelectCollection}
                variantClass="contents-entry--made"
              >
                <div className="contents-copy">
                  <span className="contents-num">{col.number}</span>
                  <h3 className="contents-title">{col.title}</h3>
                  <p className="contents-summary">{col.summary}</p>
                  <span className="contents-link">
                    Open <span className="contents-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
                <div className="contents-studio-pair" aria-hidden="true">
                  <img
                    className="studio-landscape"
                    src="/assets/personal/starry-night-painting.png"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className="studio-portrait"
                    src="/assets/personal/playdough-figures.png"
                    alt=""
                    loading="lazy"
                  />
                </div>
              </ContentsEntry>
            );
          }

          if (col.id === 'a-friday-in-red') {
            return (
              <ContentsEntry
                key={col.id}
                col={col}
                onSelectCollection={onSelectCollection}
                variantClass="contents-entry--brutown"
              >
                <div className="contents-square-thumb">
                  <img
                    src="/assets/personal/eid-day-photo.webp"
                    alt="Eid day in matching red outfits"
                    loading="lazy"
                  />
                </div>
                <div className="contents-copy">
                  <span className="contents-num">{col.number}</span>
                  <h3 className="contents-title">{col.title}</h3>
                  <p className="contents-summary">{col.summary}</p>
                  <span className="contents-link">
                    Open <span className="contents-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </ContentsEntry>
            );
          }

          if (col.id === 'person-behind-the-pages') {
            return (
              <ContentsEntry
                key={col.id}
                col={col}
                onSelectCollection={onSelectCollection}
                variantClass="contents-entry--admire"
              >
                <div className="contents-copy">
                  <div className="contents-num-row">
                    <span className="contents-num">{col.number}</span>
                    <BotanicalMotif type="lily" size={22} />
                  </div>
                  <h3 className="contents-title">{col.title}</h3>
                  <p className="contents-summary">{col.summary}</p>
                  <span className="contents-link">
                    Read <span className="contents-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </ContentsEntry>
            );
          }

          return (
            <ContentsEntry
              key={col.id}
              col={col}
              onSelectCollection={onSelectCollection}
              variantClass="contents-entry--list"
            >
              <div className="contents-copy">
                <div className="contents-num-row">
                  <span className="contents-num">{col.number}</span>
                  <BotanicalMotif type="dragonfly" size={22} />
                </div>
                <h3 className="contents-title">{col.title}</h3>
                <p className="contents-summary">{col.summary}</p>
                <span className="contents-link">
                  Open <span className="contents-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </ContentsEntry>
          );
        })}
      </div>
    </section>
  );
}
