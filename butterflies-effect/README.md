# ASCII Butterflies Effect

Two easy ways to add this effect to your site:

## Option A: Plain HTML / JS (Easiest — works on any website)

1. Copy `butterflies.min.js` into your website folder.
2. Add a `<canvas>` in your HTML:
   ```html
   <canvas id="butterfly-canvas" aria-hidden="true"></canvas>
   ```
3. Add CSS so it fills the background (and uses a monospace font for the ASCII characters):
   ```css
   #butterfly-canvas {
     position: fixed;
     inset: 0;
     width: 100vw;
     height: 100vh;
     display: block;
     font-family: ui-monospace, Menlo, Consolas, monospace;
     touch-action: none;
     z-index: 0;
   }
   ```
   *(Make sure your page content has `position: relative; z-index: 1;` so it sits above the canvas.)*
4. Load `butterflies.min.js` and start it before `</body>`:
   ```html
   <script src="./butterflies.min.js"></script>
   <script>
     AsciiButterflies.startButterflies("#butterfly-canvas", {
       theme: "dark" // or "light"
     });
   </script>
   ```

Open `demo.html` in your browser to see it working right away.

---

## Option B: TypeScript / React / Vite / Next.js

Copy the `src/` folder into your project and use either:

**Vanilla TypeScript / JS:**
```ts
import { AnimalEngine, butterflies } from "./src";

const canvas = document.querySelector("#butterfly-canvas") as HTMLCanvasElement;
const engine = new AnimalEngine(canvas, { animal: butterflies, theme: "dark" });
```

**React:**
```tsx
import { AsciiButterflies } from "./src/react";

export function Background() {
  return <AsciiButterflies theme="dark" />;
}
```
