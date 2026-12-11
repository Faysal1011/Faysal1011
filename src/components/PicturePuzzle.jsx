import React, { useEffect, useRef, useState } from 'react';
import { PUZZLE_COPY } from '../data/personalContent';
import { HeartLineIcon } from './Botanicals';
import './PicturePuzzle.css';

const GRID_SIZE = 4;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;
const STORAGE_KEY = 'picture_puzzle_solved_2026';

// Shuffle tiles via Fisher-Yates (any permutation is solvable by pair-swapping)
function createShuffledBoard() {
  const arr = Array.from({ length: TOTAL_TILES }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it's not already solved
  if (arr.every((val, idx) => val === idx)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export default function PicturePuzzle({
  imageSrc = '/assets/personal/close-up-portrait.jpg',
  onSolved,
  onReset,
  onSwapSound,
  onChimeSound,
}) {
  const [solved, setSolved] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(STORAGE_KEY) === 'true';
  });
  const [tiles, setTiles] = useState(() =>
    solved
      ? Array.from({ length: TOTAL_TILES }, (_, i) => i)
      : createShuffledBoard()
  );
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [justCompleted, setJustCompleted] = useState(false);
  const onSolvedRef = useRef(onSolved);
  onSolvedRef.current = onSolved;
  const notifiedSolvedRef = useRef(false);

  useEffect(() => {
    if (solved && !notifiedSolvedRef.current) {
      notifiedSolvedRef.current = true;
      onSolvedRef.current?.();
    } else if (!solved) {
      notifiedSolvedRef.current = false;
    }
  }, [solved]);

  const handleTileTap = (index) => {
    if (solved) return;

    // Select first tile
    if (selectedIdx === null) {
      setSelectedIdx(index);
      onSwapSound?.();
      return;
    }

    // Deselect if tapping the same tile twice
    if (selectedIdx === index) {
      setSelectedIdx(null);
      return;
    }

    // Swap the two selected tiles
    const nextTiles = [...tiles];
    [nextTiles[selectedIdx], nextTiles[index]] = [
      nextTiles[index],
      nextTiles[selectedIdx],
    ];

    setTiles(nextTiles);
    setSelectedIdx(null);
    onSwapSound?.();

    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }

    // Check if every tile is in its correct slot
    const isComplete = nextTiles.every((tileId, slotIdx) => tileId === slotIdx);
    if (isComplete) {
      setSolved(true);
      setJustCompleted(true);
      localStorage.setItem(STORAGE_KEY, 'true');
      onChimeSound?.(659.25);
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate([20, 30, 25]);
      }
    }
  };

  const handleShuffleAgain = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSolved(false);
    setJustCompleted(false);
    setSelectedIdx(null);
    setTiles(createShuffledBoard());
    onReset?.();
    onSwapSound?.();
  };

  return (
    <div
      className={`picture-puzzle-card ${solved ? 'is-solved' : ''} ${
        justCompleted ? 'is-celebrating' : ''
      }`}
    >
      <div className="puzzle-header">
        <span className="puzzle-eyebrow">{PUZZLE_COPY.eyebrow}</span>
        <h2 className="puzzle-title">
          {PUZZLE_COPY.title}{' '}
          <span className="puzzle-title-heart" aria-hidden="true">
            <HeartLineIcon size={18} />
          </span>
        </h2>
        <p className="puzzle-subtitle">
          {solved ? PUZZLE_COPY.subtitleSolved : PUZZLE_COPY.subtitleIncomplete}
        </p>
      </div>

      <div
        className="puzzle-board-frame"
        role="group"
        aria-label="4 by 4 picture swap puzzle"
      >
        <div className="puzzle-grid">
          {tiles.map((tileId, slotIdx) => {
            const origRow = Math.floor(tileId / GRID_SIZE);
            const origCol = tileId % GRID_SIZE;
            const posX = (origCol / (GRID_SIZE - 1)) * 100;
            const posY = (origRow / (GRID_SIZE - 1)) * 100;
            const isSelected = selectedIdx === slotIdx;

            return (
              <button
                key={tileId}
                type="button"
                className={`puzzle-tile ${isSelected ? 'is-selected' : ''}`}
                onClick={() => handleTileTap(slotIdx)}
                disabled={solved}
                aria-pressed={isSelected}
                aria-label={`Tile ${slotIdx + 1} of ${TOTAL_TILES}${
                  isSelected ? ', selected' : ''
                }`}
                style={{
                  backgroundImage: `url(${imageSrc})`,
                  backgroundSize: `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`,
                  backgroundPosition: `${posX}% ${posY}%`,
                }}
              />
            );
          })}
        </div>
      </div>

      {solved && (
        <div className="puzzle-footer-bar">
          <span className="puzzle-solved-note">{PUZZLE_COPY.solvedBadge}</span>
          <button
            type="button"
            className="puzzle-replay-btn"
            onClick={handleShuffleAgain}
          >
            {PUZZLE_COPY.replayLabel}
          </button>
        </div>
      )}
    </div>
  );
}
