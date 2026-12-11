import { butterflies } from "./animals/butterflies";
import { AnimalEngine } from "./engine";
import type { Tuning } from "./flock";
import type { Theme } from "./renderer";

export interface ButterflyOptions {
  theme?: Theme;
  count?: number;
  tuning?: Partial<Tuning>;
}

export function startButterflies(
  target: HTMLCanvasElement | string = "#butterfly-canvas",
  options: ButterflyOptions = {},
) {
  const canvas = typeof target === "string" ? document.querySelector<HTMLCanvasElement>(target) : target;
  if (!canvas) throw new Error(`Butterfly canvas not found: ${String(target)}`);
  return new AnimalEngine(canvas, {
    animal: butterflies,
    theme: options.theme ?? "dark",
    count: options.count,
    tuning: options.tuning,
  });
}

export { AnimalEngine, butterflies };
