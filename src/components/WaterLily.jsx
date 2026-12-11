import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GUIDED_BOOK_COPY } from '../data/personalContent';
import { HeartLineIcon } from './Botanicals';
import './WaterLily.css';

const TARGET_WATERS = 3;

export default function WaterLily({ onWaterSound, onBloomSound }) {
  const [waterCount, setWaterCount] = useState(0);
  const [isPouring, setIsPouring] = useState(false);
  const [canPos, setCanPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoPouring, setIsAutoPouring] = useState(false);
  const [droplets, setDroplets] = useState([]);

  const dragStartRef = useRef({ x: 0, y: 0 });
  const canRef = useRef(null);
  const plantZoneRef = useRef(null);
  const wateredThisCycleRef = useRef(false);
  const wasDraggedRef = useRef(false);
  const autoTimersRef = useRef([]);

  const isWatered = waterCount >= TARGET_WATERS;

  const incrementWaterCount = useCallback(() => {
    if (wateredThisCycleRef.current) return;
    wateredThisCycleRef.current = true;

    setWaterCount((prev) => {
      if (prev >= TARGET_WATERS) return prev;
      const next = Math.min(TARGET_WATERS, prev + 1);
      if (next === TARGET_WATERS) {
        onBloomSound?.(659.25);
      } else {
        onWaterSound?.(523.25);
      }
      return next;
    });
  }, [onBloomSound, onWaterSound]);

  // Spawn water droplets while pouring & prune old ones
  useEffect(() => {
    if (!isPouring) {
      const clearTimer = window.setTimeout(() => setDroplets([]), 650);
      return () => window.clearTimeout(clearTimer);
    }

    const interval = window.setInterval(() => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setDroplets((prev) => [
        ...prev.slice(-10),
        { id, offsetX: Math.random() * 24 - 12 },
      ]);
    }, 120);

    const bloomTimer = window.setTimeout(() => {
      incrementWaterCount();
    }, 1100);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(bloomTimer);
    };
  }, [isPouring, incrementWaterCount]);

  useEffect(() => {
    return () => {
      autoTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handlePointerDown = (e) => {
    if (isAutoPouring) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    wateredThisCycleRef.current = false;
    wasDraggedRef.current = false;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - canPos.x,
      y: e.clientY - canPos.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;

    const newX = e.clientX - dragStartRef.current.x;
    const newY = e.clientY - dragStartRef.current.y;
    if (Math.hypot(newX, newY) > 6) {
      wasDraggedRef.current = true;
    }
    setCanPos({ x: newX, y: newY });

    if (canRef.current && plantZoneRef.current) {
      const canRect = canRef.current.getBoundingClientRect();
      const plantRect = plantZoneRef.current.getBoundingClientRect();

      const isOverPlant =
        canRect.left < plantRect.right + 20 &&
        canRect.right > plantRect.left &&
        canRect.top < plantRect.bottom - 40 &&
        canRect.bottom > plantRect.top - 60;

      setIsPouring(isOverPlant);
    }
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    setIsPouring(false);
    setCanPos({ x: 0, y: 0 });
  };

  // Accessible keyboard pour sequence (Enter / Space)
  const triggerKeyboardPour = () => {
    if (isDragging || isAutoPouring) return;
    wateredThisCycleRef.current = false;
    setIsAutoPouring(true);

    let offsetX = -75;
    let offsetY = -55;
    if (canRef.current && plantZoneRef.current) {
      const canRect = canRef.current.getBoundingClientRect();
      const plantRect = plantZoneRef.current.getBoundingClientRect();
      offsetX = plantRect.left + plantRect.width * 0.55 - canRect.left;
      offsetY = plantRect.top - canRect.top - 12;
    }

    setCanPos({ x: offsetX, y: offsetY });
    setIsPouring(true);

    const endTimer = window.setTimeout(() => {
      setIsPouring(false);
      setCanPos({ x: 0, y: 0 });
      setIsAutoPouring(false);
    }, 1250);

    autoTimersRef.current.push(endTimer);
  };

  const handleCanClick = () => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }
    if (!isDragging && !isAutoPouring) {
      triggerKeyboardPour();
    }
  };

  const stageClass =
    waterCount === 0
      ? 'is-dead'
      : waterCount === 1
      ? 'is-reviving-1'
      : waterCount === 2
      ? 'is-reviving-2'
      : 'is-bloomed';

  const getTitle = () => GUIDED_BOOK_COPY.lilyTitles[Math.min(waterCount, 3)];

  return (
    <div className="lily-specimen-card">
      <div className="lily-header">
        <span className="lily-specimen-tag" aria-live="polite">
          {GUIDED_BOOK_COPY.lilyTag}{' '}
          {!isWatered ? `(${waterCount}/${TARGET_WATERS})` : '· BLOOMED'}
        </span>
        <h3 className="lily-title">{getTitle()}</h3>
      </div>

      {!isWatered && !isDragging && !isAutoPouring && (
        <svg
          className="lily-guide-arrow"
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 20 15 C 110 15, 155 50, 145 105"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 139 97 L 145 106 L 152 99"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      <div className="lily-stage">
        <div ref={plantZoneRef} className={`lily-plant-area ${stageClass}`}>
          <div className="lily-droplets" aria-hidden="true">
            {droplets.map((drop) => (
              <span
                key={drop.id}
                className="lily-drop"
                style={{ left: `calc(50% + ${drop.offsetX}px)` }}
              />
            ))}
          </div>

          <svg
            className="lily-svg"
            viewBox="0 0 260 280"
            fill="none"
            role="img"
            aria-label={`Peace lily plant, ${
              isWatered
                ? 'in full bloom'
                : `${waterCount} of ${TARGET_WATERS} waterings completed`
            }`}
          >
            {/* Leaves */}
            <path
              className="lily-leaf lily-leaf-left"
              d="M130 220 Q85 150 45 120 Q70 105 95 125 Q115 155 130 220Z"
              fill="#5B7A5E"
            />
            <path
              className="lily-leaf lily-leaf-right"
              d="M130 220 Q175 145 215 125 Q195 105 165 125 Q145 155 130 220Z"
              fill="#6C8C6F"
            />
            <path
              className="lily-leaf lily-leaf-low-left"
              d="M130 220 Q95 185 60 190 Q75 170 100 175 Z"
              fill="#4B684E"
            />
            <path
              className="lily-leaf lily-leaf-low-right"
              d="M130 220 Q165 185 200 190 Q185 170 160 175 Z"
              fill="#5B7A5E"
            />

            {/* Center Main Peace Lily Bloom */}
            <g className="lily-stem-center">
              <path
                className="lily-stem-path"
                d="M130 220 Q128 130 130 75"
                stroke="#4B684E"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                className="lily-spathe"
                d="M130 78 C110 62 108 32 130 12 C152 32 150 62 130 78 Z"
                fill="#FAF7F0"
                stroke="#D8D0C1"
                strokeWidth="1.5"
              />
              <path
                className="lily-spadix"
                d="M130 62 L130 34"
                stroke="#E2B23B"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            {/* Left Side Bloom */}
            <g className="lily-stem-left">
              <path
                className="lily-stem-path"
                d="M130 220 Q85 175 55 165"
                stroke="#4B684E"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                className="lily-spathe"
                d="M55 165 C42 155 24 158 14 168 C26 178 44 175 55 165 Z"
                fill="#FAF7F0"
                stroke="#D8D0C1"
                strokeWidth="1.5"
              />
              <circle
                className="lily-spadix-dot"
                cx="34"
                cy="166"
                r="2.5"
                fill="#E2B23B"
              />
            </g>

            {/* Right Side Bloom */}
            <g className="lily-stem-right">
              <path
                className="lily-stem-path"
                d="M130 220 Q175 170 205 160"
                stroke="#4B684E"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                className="lily-spathe"
                d="M205 160 C218 150 236 153 246 163 C234 173 216 170 205 160 Z"
                fill="#FAF7F0"
                stroke="#D8D0C1"
                strokeWidth="1.5"
              />
              <circle
                className="lily-spadix-dot"
                cx="226"
                cy="161"
                r="2.5"
                fill="#E2B23B"
              />
            </g>

            {/* Hand-drawn Terracotta/Ochre Pot */}
            <path
              d="M95 215 H165 L157 268 C156 273 151 276 146 276 H114 C109 276 104 273 103 268 L95 215 Z"
              fill="#DFAC3E"
              stroke="#B88725"
              strokeWidth="1.5"
            />
            <rect
              x="91"
              y="207"
              width="78"
              height="10"
              rx="4"
              fill="#E8B94F"
              stroke="#B88725"
              strokeWidth="1.5"
            />
            <path
              d="M105 212 H155"
              stroke="#FAF7F0"
              strokeWidth="2"
              strokeDasharray="3 5"
            />
          </svg>
        </div>

        {/* Draggable & Keyboard-Accessible Watering Can */}
        <button
          type="button"
          ref={canRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClick={handleCanClick}
          className={`lily-can-wrapper ${isDragging ? 'dragging' : ''} ${
            isPouring ? 'pouring' : ''
          }`}
          style={{
            transform: `translate3d(${canPos.x}px, ${canPos.y}px, 0) rotate(${
              isPouring ? '-35deg' : '0deg'
            })`,
          }}
          aria-label="Drag watering can over the peace lily, or press to water it"
        >
          <div className={`lily-stream ${isPouring ? 'active' : ''}`} />

          <svg
            className="lily-can-svg"
            viewBox="0 0 110 90"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M35 32 L82 32 L87 74 H42 L35 32 Z"
              fill="#4A7C9B"
              stroke="#2F556E"
              strokeWidth="1.5"
            />
            <path
              d="M82 37 C100 37 100 68 85 68"
              stroke="#4A7C9B"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M38 56 L10 38"
              stroke="#4A7C9B"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M47 67 H80"
              stroke="#FAF7F0"
              strokeWidth="2.5"
              strokeDasharray="3 4"
            />
          </svg>

          <span className="lily-can-label">
            {isWatered ? (
              <>
                {GUIDED_BOOK_COPY.lilyCanDone} <HeartLineIcon size={13} />
              </>
            ) : (
              GUIDED_BOOK_COPY.lilyCanPrompt
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
