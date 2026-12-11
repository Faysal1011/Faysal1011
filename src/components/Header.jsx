import React from 'react';

export function Header({ activeView, onNavigate, soundEnabled, onToggleSound }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="brand-button"
          onClick={() => onNavigate('index')}
        >
          <span className="brand-title">THE THINGS WE KEPT</span>
          <span className="brand-subtitle">A year of little things I don&apos;t want to forget</span>
        </button>

        <nav className="header-controls" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-pill ${activeView === 'index' || activeView === 'collection' ? 'is-active' : ''}`}
            onClick={() => onNavigate('index')}
            aria-current={activeView === 'index' ? 'page' : undefined}
          >
            Archive
          </button>
          <button
            type="button"
            className={`nav-pill nav-pill-letter ${activeView === 'letter' ? 'is-active' : ''}`}
            onClick={() => onNavigate('letter')}
            aria-current={activeView === 'letter' ? 'page' : undefined}
            aria-label="Correspondence Room"
          >
            <span className="nav-label-full">Correspondence Room</span>
            <span className="nav-label-short" aria-hidden="true">Letter</span>
          </button>
          <button
            type="button"
            className="sound-toggle"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute subtle paper chimes' : 'Enable subtle paper chimes'}
            title={soundEnabled ? 'Mute subtle paper chimes' : 'Enable subtle paper chimes'}
          >
            <span aria-hidden="true">{soundEnabled ? '♪' : '×'}</span>
            <span className="sound-label-text">{soundEnabled ? 'On' : 'Muted'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
