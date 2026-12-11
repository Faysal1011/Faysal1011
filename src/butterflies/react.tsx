"use client";

import { useEffect, useRef } from "react";
import { butterflies } from "./animals/butterflies";
import { AnimalEngine } from "./engine";
import type { Theme } from "./renderer";

/** Glyphs come from the canvas's font-family, so give it (or a parent) a monospace font. */
export function AsciiButterflies({
  className,
  count,
  theme = "dark",
  active = true,
}: { className?: string; count?: number; theme?: Theme; active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<AnimalEngine | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new AnimalEngine(canvas, { animal: butterflies, count, theme });
    engine.setActive(active);
    engineRef.current = engine;
    return () => engine.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    engineRef.current?.setActive(active);
  }, [active]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`ascii-butterflies ${className ?? ""}`} />;
}
