import React, { useEffect, useState } from 'react';
import { COLLECTIONS } from './data/collections';
import { Header } from './components/Header';
import { ArchiveIndex } from './components/ArchiveIndex';
import { CollectionView } from './components/CollectionView';
import { CorrespondenceRoom } from './components/CorrespondenceRoom';
import { Footer } from './components/Footer';
import { playSoftChime } from './utils/sound';

export default function App() {
  const [view, setView] = useState('index'); // 'index' | 'collection' | 'letter'
  const [selectedCollectionId, setSelectedCollectionId] = useState(COLLECTIONS[0].id);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view, selectedCollectionId]);

  const handleNavigate = (nextView) => {
    setView(nextView);
    playSoftChime(soundEnabled, 440);
  };

  const handleSelectCollection = (collectionId) => {
    setSelectedCollectionId(collectionId);
    setView('collection');
    playSoftChime(soundEnabled, 493.88);
  };

  const currentIndex = COLLECTIONS.findIndex((c) => c.id === selectedCollectionId);
  const currentCollection = COLLECTIONS[currentIndex] || COLLECTIONS[0];
  const prevCollection = currentIndex > 0 ? COLLECTIONS[currentIndex - 1] : null;
  const nextCollection =
    currentIndex < COLLECTIONS.length - 1 ? COLLECTIONS[currentIndex + 1] : null;

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header
        activeView={view}
        onNavigate={handleNavigate}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />

      <main id="main-content" className="main-content">
        {view === 'index' && (
          <ArchiveIndex
            collections={COLLECTIONS}
            onSelectCollection={handleSelectCollection}
            onOpenLetter={() => handleNavigate('letter')}
          />
        )}

        {view === 'collection' && (
          <CollectionView
            key={currentCollection.id}
            collection={currentCollection}
            prevCollection={prevCollection}
            nextCollection={nextCollection}
            onSelectCollection={handleSelectCollection}
            onBackToIndex={() => handleNavigate('index')}
            onOpenLetter={() => handleNavigate('letter')}
            onPlayChime={(freq) => playSoftChime(soundEnabled, freq)}
          />
        )}

        {view === 'letter' && (
          <CorrespondenceRoom
            onBackToIndex={() => handleNavigate('index')}
            onPlayChime={(freq) => playSoftChime(soundEnabled, freq)}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
