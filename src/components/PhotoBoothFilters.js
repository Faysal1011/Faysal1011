export const BOOTH_FILTERS = [
  {
    id: 'none',
    label: 'No filter',
    icon: '○',
    overlay: {},
  },
  {
    id: 'heart-burst',
    label: 'Heart burst',
    icon: '♡',
    overlay: {
      glasses: true, // Heart sunglasses
      hearts: true,  // Floating doodle hearts
      blush: true,   // Soft pink blush
      text: true,    // "Boka ♡" / "Khanedojjal ♡"
    },
  },
  {
    id: 'flower-crown',
    label: 'Flower crown',
    icon: '❀',
    overlay: {
      crown: true,   // Sunflower crown
      sparkles: true,
      blush: true,
    },
  },
  {
    id: 'cat-ears',
    label: 'Cat ears',
    icon: '🐱',
    overlay: {
      catEars: true,  // Sunflower cat ears
      whiskers: true, // Doodle whiskers
      nose: true,
      blush: true,
    },
  },
  {
    id: 'blushing',
    label: 'Blushing',
    icon: '✦',
    overlay: {
      heavyBlush: true,
      stars: true,
      sparkles: true,
    },
  },
  {
    id: 'retro-film',
    label: 'Retro film',
    icon: '🎞️',
    overlay: {
      grain: true,
      vintageTint: true,
      vignette: true,
      dateStamp: true,
    },
  },
  {
    id: 'alpana-love',
    label: 'Alpana love',
    icon: '🪷',
    overlay: {
      alpanaFrame: true,
      lotusDoodles: true,
      kalkaSparkle: true,
    },
  },
  {
    id: 'funny-doodles',
    label: 'Doodles',
    icon: '✎',
    overlay: {
      scribbles: true,
      funnyText: true,
      arrowNote: true,
    },
  },
];

export function getBoothFilter(filterId) {
  return BOOTH_FILTERS.find((f) => f.id === filterId) || BOOTH_FILTERS[0];
}

function drawHeartPath(ctx, cx, cy, size) {
  const s = size;
  ctx.beginPath();
  ctx.moveTo(cx, cy + s * 0.35);
  ctx.bezierCurveTo(cx - s * 0.55, cy - s * 0.05, cx - s * 0.52, cy - s * 0.62, cx, cy - s * 0.25);
  ctx.bezierCurveTo(cx + s * 0.52, cy - s * 0.62, cx + s * 0.55, cy - s * 0.05, cx, cy + s * 0.35);
  ctx.closePath();
}

function drawFourPointStar(ctx, cx, cy, r, fillStyle) {
  ctx.save();
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx, cy, cx + r, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + r);
  ctx.quadraticCurveTo(cx, cy, cx - r, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSoftBlush(ctx, dx, dy, w, h, alpha = 0.32, radiusScale = 1) {
  const rx = w * 0.085 * radiusScale;
  const ry = h * 0.042 * radiusScale;
  [
    [dx + w * 0.3, dy + h * 0.56],
    [dx + w * 0.7, dy + h * 0.56],
  ].forEach(([cx, cy]) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const grad = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    grad.addColorStop(0, `rgba(232, 108, 134, ${alpha})`);
    grad.addColorStop(1, 'rgba(232, 108, 134, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawSunflower(ctx, cx, cy, r, petals = 10) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#f2b229';
  ctx.strokeStyle = '#a3583f';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petals);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.72, r * 0.24, r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLotusDoodle(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#9e2a2b';
  ctx.fillStyle = 'rgba(201, 100, 123, 0.35)';
  ctx.lineWidth = 1.8;

  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.bezierCurveTo(-7, -4, -7, 6, 0, 11);
  ctx.bezierCurveTo(7, 6, 7, -4, 0, -14);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 11);
  ctx.bezierCurveTo(-11, 8, -14, -1, -10, -7);
  ctx.bezierCurveTo(-5, -3, -2, 4, 0, 11);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 11);
  ctx.bezierCurveTo(11, 8, 14, -1, 10, -7);
  ctx.bezierCurveTo(5, -3, 2, 4, 0, 11);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws the active filter's visual effects & AR overlays onto a single video panel
 * on the composite capture canvas so the saved PNG matches the live preview.
 */
export function drawFilterOnCanvas(
  ctx,
  filterId,
  { dx, dy, w, h, doodleNote = 'Boka ♡', funnyNote = 'copycat!' }
) {
  const filter = getBoothFilter(filterId);
  const ov = filter.overlay;
  if (!ov || filter.id === 'none' || Object.keys(ov).length === 0) return;

  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, w, h);
  ctx.clip();

  // Retro film tint, vignette & grain go directly over the photo feed
  if (ov.vintageTint) {
    ctx.fillStyle = 'rgba(222, 168, 92, 0.18)';
    ctx.fillRect(dx, dy, w, h);
    ctx.fillStyle = 'rgba(92, 54, 28, 0.08)';
    ctx.fillRect(dx, dy, w, h);
  }

  if (ov.vignette) {
    const vGrad = ctx.createRadialGradient(
      dx + w / 2,
      dy + h / 2,
      w * 0.25,
      dx + w / 2,
      dy + h / 2,
      w * 0.78
    );
    vGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vGrad.addColorStop(1, 'rgba(26, 18, 12, 0.45)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(dx, dy, w, h);
  }

  if (ov.grain) {
    ctx.fillStyle = 'rgba(255, 250, 236, 0.18)';
    for (let i = 0; i < 420; i++) {
      const gx = dx + ((i * 97) % w);
      const gy = dy + ((i * 53 + (i % 7) * 19) % h);
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  if (ov.dateStamp) {
    ctx.fillStyle = '#ff9234';
    ctx.font = 'bold 17px monospace';
    ctx.textAlign = 'right';
    ctx.shadowColor = 'rgba(255, 110, 20, 0.55)';
    ctx.shadowBlur = 6;
    ctx.fillText("'26 12 11", dx + w - 20, dy + h - 24);
    ctx.shadowBlur = 0;
  }

  if (ov.blush) {
    drawSoftBlush(ctx, dx, dy, w, h, 0.36, 1);
  }

  if (ov.heavyBlush) {
    drawSoftBlush(ctx, dx, dy, w, h, 0.54, 1.25);
    // Cute diagonal anime/Instagram blush strokes
    ctx.strokeStyle = 'rgba(201, 65, 92, 0.75)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    [dx + w * 0.27, dx + w * 0.67].forEach((bx) => {
      const by = dy + h * 0.55;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(bx + i * 12, by + 6);
        ctx.lineTo(bx + i * 12 + 7, by - 8);
        ctx.stroke();
      }
    });
  }

  // Heart sunglasses + floating hearts + doodle text
  if (ov.glasses) {
    const leftX = dx + w * 0.36;
    const rightX = dx + w * 0.64;
    const eyeY = dy + h * 0.43;

    // Bridge
    ctx.strokeStyle = '#9e2a2b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(leftX + 34, eyeY - 10);
    ctx.quadraticCurveTo(dx + w * 0.5, eyeY - 22, rightX - 34, eyeY - 10);
    ctx.stroke();

    [leftX, rightX].forEach((cx) => {
      ctx.save();
      ctx.fillStyle = 'rgba(214, 72, 108, 0.76)';
      ctx.strokeStyle = '#9e2a2b';
      ctx.lineWidth = 3.2;
      drawHeartPath(ctx, cx, eyeY + 8, 86);
      ctx.fill();
      ctx.stroke();

      // Gloss highlight on lens
      ctx.strokeStyle = 'rgba(255, 254, 249, 0.75)';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 22, eyeY - 12);
      ctx.quadraticCurveTo(cx - 14, eyeY - 20, cx - 5, eyeY - 15);
      ctx.stroke();
      ctx.restore();
    });
  }

  if (ov.hearts) {
    const hearts = [
      [0.18, 0.22, 22, -0.2],
      [0.84, 0.18, 26, 0.18],
      [0.14, 0.72, 18, -0.15],
      [0.86, 0.66, 20, 0.22],
    ];
    hearts.forEach(([px, py, size, rot]) => {
      ctx.save();
      ctx.translate(dx + w * px, dy + h * py);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(212, 93, 121, 0.85)';
      ctx.strokeStyle = '#9e2a2b';
      ctx.lineWidth = 1.6;
      drawHeartPath(ctx, 0, 0, size);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  }

  if (ov.text) {
    ctx.save();
    ctx.translate(dx + w * 0.5, dy + h * 0.21);
    ctx.rotate(-0.08);
    ctx.fillStyle = '#9e2a2b';
    ctx.font = 'bold 34px "Caveat", cursive, Georgia';
    ctx.textAlign = 'center';
    ctx.fillText(doodleNote, 0, 0);
    ctx.restore();
  }

  // Sunflower crown
  if (ov.crown) {
    const flowers = [
      [0.24, 0.2, 20],
      [0.34, 0.16, 23],
      [0.5, 0.14, 27],
      [0.66, 0.16, 23],
      [0.76, 0.2, 20],
    ];
    // Vine arc
    ctx.strokeStyle = '#526b52';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dx + w * 0.2, dy + h * 0.22);
    ctx.quadraticCurveTo(dx + w * 0.5, dy + h * 0.12, dx + w * 0.8, dy + h * 0.22);
    ctx.stroke();

    flowers.forEach(([px, py, r]) => {
      drawSunflower(ctx, dx + w * px, dy + h * py, r);
    });
  }

  // Cat ears, whiskers & nose
  if (ov.catEars) {
    const ears = [
      { bx: 0.24, tipX: 0.27, innerX: 0.4, tilt: -0.15 },
      { bx: 0.76, tipX: 0.73, innerX: 0.6, tilt: 0.15 },
    ];
    ears.forEach(({ bx, tipX, innerX }) => {
      ctx.save();
      ctx.fillStyle = '#f2b229';
      ctx.strokeStyle = '#a3583f';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(dx + w * bx, dy + h * 0.24);
      ctx.lineTo(dx + w * tipX, dy + h * 0.08);
      ctx.lineTo(dx + w * innerX, dy + h * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner pink ear
      ctx.fillStyle = 'rgba(212, 93, 121, 0.55)';
      ctx.beginPath();
      ctx.moveTo(dx + w * ((bx + tipX) / 2), dy + h * 0.21);
      ctx.lineTo(dx + w * tipX, dy + h * 0.115);
      ctx.lineTo(dx + w * ((innerX + tipX) / 2), dy + h * 0.195);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  if (ov.nose) {
    const nx = dx + w * 0.5;
    const ny = dy + h * 0.53;
    ctx.fillStyle = '#d45d79';
    ctx.strokeStyle = '#9e2a2b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(nx - 10, ny - 5);
    ctx.lineTo(nx + 10, ny - 5);
    ctx.lineTo(nx, ny + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  if (ov.whiskers) {
    ctx.strokeStyle = '#fffef9';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    [-1, 1].forEach((dir) => {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(dx + w * (0.5 + dir * 0.13), dy + h * 0.55 + i * 10);
        ctx.quadraticCurveTo(
          dx + w * (0.5 + dir * 0.24),
          dy + h * 0.54 + i * 14,
          dx + w * (0.5 + dir * 0.34),
          dy + h * 0.56 + i * 19
        );
        ctx.stroke();
      }
    });
  }

  if (ov.sparkles) {
    [
      [0.16, 0.28, 13],
      [0.83, 0.26, 15],
      [0.2, 0.64, 10],
      [0.82, 0.68, 12],
    ].forEach(([px, py, r]) => {
      drawFourPointStar(ctx, dx + w * px, dy + h * py, r, 'rgba(255, 245, 196, 0.92)');
    });
  }

  if (ov.stars) {
    [
      [0.22, 0.21, 16],
      [0.78, 0.19, 14],
      [0.5, 0.13, 18],
    ].forEach(([px, py, r]) => {
      drawFourPointStar(ctx, dx + w * px, dy + h * py, r, '#f2b229');
    });
  }

  // Alpana Love (Bengali folk motif overlay)
  if (ov.alpanaFrame) {
    ctx.strokeStyle = 'rgba(158, 42, 43, 0.72)';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(dx + 14, dy + 14, w - 28, h - 28);

    ctx.strokeStyle = 'rgba(255, 254, 249, 0.85)';
    ctx.setLineDash([4, 6]);
    ctx.strokeRect(dx + 22, dy + 22, w - 44, h - 44);
    ctx.setLineDash([]);

    // Corner kalka arcs
    [
      [dx + 14, dy + 14, 1, 1],
      [dx + w - 14, dy + 14, -1, 1],
      [dx + 14, dy + h - 14, 1, -1],
      [dx + w - 14, dy + h - 14, -1, -1],
    ].forEach(([cx, cy, sx, sy]) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sx, sy);
      ctx.strokeStyle = '#9e2a2b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI / 2);
      ctx.stroke();
      ctx.fillStyle = '#fffef9';
      for (let a = 0.25; a < 1.4; a += 0.35) {
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 42, Math.sin(a) * 42, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  if (ov.lotusDoodles) {
    drawLotusDoodle(ctx, dx + w * 0.16, dy + h * 0.16, 1.1);
    drawLotusDoodle(ctx, dx + w * 0.84, dy + h * 0.16, 1.1);
  }

  if (ov.kalkaSparkle) {
    drawFourPointStar(ctx, dx + w * 0.5, dy + h * 0.12, 14, '#d9a420');
    drawFourPointStar(ctx, dx + w * 0.15, dy + h * 0.78, 10, '#fffef9');
    drawFourPointStar(ctx, dx + w * 0.85, dy + h * 0.78, 10, '#fffef9');
  }

  // Funny Doodles
  if (ov.scribbles) {
    ctx.save();
    ctx.strokeStyle = '#f2b229';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    // Halo squiggle above head
    ctx.beginPath();
    ctx.ellipse(dx + w * 0.5, dy + h * 0.15, 62, 16, -0.05, 0, Math.PI * 2);
    ctx.stroke();
    // Side spiral doodle
    ctx.strokeStyle = '#9e2a2b';
    ctx.beginPath();
    ctx.moveTo(dx + w * 0.16, dy + h * 0.26);
    ctx.bezierCurveTo(
      dx + w * 0.11,
      dy + h * 0.22,
      dx + w * 0.22,
      dy + h * 0.18,
      dx + w * 0.18,
      dy + h * 0.14
    );
    ctx.stroke();
    ctx.restore();
  }

  if (ov.arrowNote) {
    ctx.save();
    ctx.strokeStyle = '#fffef9';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(dx + w * 0.72, dy + h * 0.26);
    ctx.quadraticCurveTo(dx + w * 0.65, dy + h * 0.34, dx + w * 0.58, dy + h * 0.36);
    ctx.stroke();
    // Arrowhead
    ctx.beginPath();
    ctx.moveTo(dx + w * 0.61, dy + h * 0.33);
    ctx.lineTo(dx + w * 0.57, dy + h * 0.365);
    ctx.lineTo(dx + w * 0.62, dy + h * 0.39);
    ctx.stroke();
    ctx.restore();
  }

  if (ov.funnyText) {
    ctx.save();
    ctx.translate(dx + w * 0.74, dy + h * 0.22);
    ctx.rotate(0.1);
    ctx.fillStyle = '#fffef9';
    ctx.strokeStyle = '#9e2a2b';
    ctx.lineWidth = 3;
    ctx.font = 'bold 28px "Caveat", cursive, Georgia';
    ctx.textAlign = 'center';
    ctx.strokeText(funnyNote, 0, 0);
    ctx.fillText(funnyNote, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}
