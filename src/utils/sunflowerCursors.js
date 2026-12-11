function toDataUrl(svgString) {
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svgString.trim())}")`;
}

// Reusable miniature sunflower head (centered at cx, cy with radius r)
function sunflowerHeadSvg(cx = 16, cy = 16, r = 9) {
  const petals = Array.from({ length: 12 }, (_, i) => {
    const angle = i * 30;
    return `<ellipse cx="${cx}" cy="${cy - r * 0.72}" rx="${(r * 0.34).toFixed(1)}" ry="${(r * 0.45).toFixed(1)}" fill="#f4b825" stroke="#b8760b" stroke-width="0.6" transform="rotate(${angle} ${cx} ${cy})" />`;
  }).join('');

  return `
    ${petals}
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.46).toFixed(1)}" fill="#4a2c12" stroke="#2d1908" stroke-width="0.7" />
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.25).toFixed(1)}" fill="none" stroke="#f6c945" stroke-width="0.6" stroke-dasharray="1.2 1.6" />
  `;
}

function buildCursors() {
  // 1. Normal pointer (tilted sunflower + leaf)
  const normal = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <path d="M18 22 C23 23, 27 27, 26 31 C22 31, 18 27, 18 22 Z" fill="#5e7d34" stroke="#394f1c" stroke-width="1" />
      <g transform="rotate(-18 15 15)">
        ${sunflowerHeadSvg(15, 15, 10.5)}
      </g>
    </svg>
  `);

  // 2. Link select (sunflower + dark badge with key/link glyph)
  const pointer = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <path d="M17 21 C22 22, 26 26, 25 30 C21 30, 17 26, 17 21 Z" fill="#5e7d34" stroke="#394f1c" stroke-width="1" />
      <g transform="rotate(-18 14 14)">
        ${sunflowerHeadSvg(14, 14, 10)}
      </g>
      <circle cx="26" cy="25" r="6.2" fill="#232520" stroke="#e5c158" stroke-width="1.2" />
      <circle cx="24.5" cy="25" r="1.8" fill="none" stroke="#e5c158" stroke-width="1.2" />
      <line x1="26.3" y1="25" x2="29.2" y2="25" stroke="#e5c158" stroke-width="1.2" stroke-linecap="round" />
    </svg>
  `);

  // 3. Text select (I-beam with small sunflower in the middle)
  const text = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="36" viewBox="0 0 32 36">
      <path d="M10 5 H14.5 L16 7 L17.5 5 H22 M16 7 V29 M10 31 H14.5 L16 29 L17.5 31 H22" stroke="#d4a024" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      ${sunflowerHeadSvg(16, 18, 6.2)}
    </svg>
  `);

  // 4. Busy / wait (ring of golden seed/petal ticks around sunflower)
  const wait = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      ${sunflowerHeadSvg(18, 18, 6.8)}
      <ellipse cx="18" cy="4.5" rx="2.2" ry="3.2" fill="#e5a923" stroke="#8a5a08" stroke-width="0.7" />
      <ellipse cx="27.5" cy="8.5" rx="2.2" ry="3.2" fill="#f3c64f" stroke="#8a5a08" stroke-width="0.7" transform="rotate(45 27.5 8.5)" />
      <ellipse cx="31.5" cy="18" rx="2.2" ry="3.2" fill="#d9981e" stroke="#8a5a08" stroke-width="0.7" transform="rotate(90 31.5 18)" />
      <ellipse cx="27.5" cy="27.5" rx="2.2" ry="3.2" fill="#f3c64f" stroke="#8a5a08" stroke-width="0.7" transform="rotate(135 27.5 27.5)" />
      <ellipse cx="18" cy="31.5" rx="2.2" ry="3.2" fill="#e5a923" stroke="#8a5a08" stroke-width="0.7" />
      <ellipse cx="8.5" cy="27.5" rx="2.2" ry="3.2" fill="#f3c64f" stroke="#8a5a08" stroke-width="0.7" transform="rotate(45 8.5 27.5)" />
      <ellipse cx="4.5" cy="18" rx="2.2" ry="3.2" fill="#d9981e" stroke="#8a5a08" stroke-width="0.7" transform="rotate(90 4.5 18)" />
      <ellipse cx="8.5" cy="8.5" rx="2.2" ry="3.2" fill="#f3c64f" stroke="#8a5a08" stroke-width="0.7" transform="rotate(135 8.5 8.5)" />
    </svg>
  `);

  // 5. Move (4-way green leaf arrows with sunflower center)
  const move = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <line x1="18" y1="6" x2="18" y2="30" stroke="#d4a024" stroke-width="1.6" />
      <line x1="6" y1="18" x2="30" y2="18" stroke="#d4a024" stroke-width="1.6" />
      <polygon points="18,3 15,8 21,8" fill="#5e7d34" stroke="#35491a" stroke-width="0.8" />
      <polygon points="18,33 15,28 21,28" fill="#5e7d34" stroke="#35491a" stroke-width="0.8" />
      <polygon points="3,18 8,15 8,21" fill="#5e7d34" stroke="#35491a" stroke-width="0.8" />
      <polygon points="33,18 28,15 28,21" fill="#5e7d34" stroke="#35491a" stroke-width="0.8" />
      ${sunflowerHeadSvg(18, 18, 6.2)}
    </svg>
  `);

  // 6. Handwriting (green stem/pencil pointing to bottom-left with sunflower top)
  const handwriting = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <line x1="25" y1="11" x2="9" y2="27" stroke="#5e7d34" stroke-width="4.2" stroke-linecap="round" />
      <polygon points="9,27 6,30 11,29" fill="#3a2d1d" />
      ${sunflowerHeadSvg(26, 10, 6.8)}
    </svg>
  `);

  // 7. Unavailable (sunflower + red/dark slash circle)
  const notAllowed = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <g transform="rotate(-18 14 14)">
        ${sunflowerHeadSvg(14, 14, 10)}
      </g>
      <circle cx="26" cy="25" r="6.2" fill="#4a1616" stroke="#f3c64f" stroke-width="1.1" />
      <line x1="22.2" y1="21.2" x2="29.8" y2="28.8" stroke="#f3c64f" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  `);

  // 8. Help (sunflower + ? badge)
  const help = toDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <g transform="rotate(-18 14 14)">
        ${sunflowerHeadSvg(14, 14, 10)}
      </g>
      <circle cx="26" cy="25" r="6.2" fill="#3b2812" stroke="#e5c158" stroke-width="1.2" />
      <text x="26" y="28.3" text-anchor="middle" fill="#f7dc7c" font-size="9.5" font-weight="bold" font-family="Georgia, serif">?</text>
    </svg>
  `);

  return {
    normal,
    pointer,
    text,
    wait,
    move,
    handwriting,
    notAllowed,
    help,
  };
}

let cachedCursors = null;

export function applySunflowerCursors() {
  if (typeof document === 'undefined') return;
  if (!cachedCursors) {
    cachedCursors = buildCursors();
  }

  const root = document.documentElement;
  root.style.setProperty('--cursor-normal', `${cachedCursors.normal} 14 14, auto`);
  root.style.setProperty('--cursor-pointer', `${cachedCursors.pointer} 14 14, pointer`);
  root.style.setProperty('--cursor-text', `${cachedCursors.text} 16 18, text`);
  root.style.setProperty('--cursor-wait', `${cachedCursors.wait} 18 18, wait`);
  root.style.setProperty('--cursor-move', `${cachedCursors.move} 18 18, move`);
  root.style.setProperty(
    '--cursor-handwriting',
    `${cachedCursors.handwriting} 7 29, crosshair`
  );
  root.style.setProperty(
    '--cursor-not-allowed',
    `${cachedCursors.notAllowed} 14 14, not-allowed`
  );
  root.style.setProperty('--cursor-help', `${cachedCursors.help} 14 14, help`);
}
