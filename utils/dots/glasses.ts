import type { Model } from '@/types/dots';
import { createDots, grid, insideRoundedRect, roundedRect } from './shapes';

const [WIDTH, HEIGHT, RADIUS] = [1.4, 1.02, 0.34];

const wrap = (x: number) => x * x * 0.07;

export const glasses: Model = {
  pose: { yaw: 0.5, sway: 0.24, pitch: 0.2, roll: -0.04, scale: 1.02, y: -0.05 },
  build(step) {
    const { dots, add } = createDots();
    for (const side of [-1, 1]) {
      const center = side * 0.88;
      for (const [x, y] of grid(WIDTH - 0.16, HEIGHT - 0.16, step))
        if (insideRoundedRect(x, y, WIDTH - 0.16, HEIGHT - 0.16, RADIUS - 0.05))
          add(center + x, y, wrap(center + x), { lit: true });
      for (const [x, y] of roundedRect(WIDTH, HEIGHT, RADIUS, step * 0.55)) {
        const z = wrap(center + x);
        add(center + x, y, z - 0.05, { size: 1.3, accent: true });
        add(center + x * 1.07, y * 1.09, z, { size: 1.1, accent: true });
        add(center + x, y, z + 0.07, { accent: true });
      }
      // Arms, thicker near the hinge
      for (let z = 0.2; z < 2.3; z += step * 0.75) {
        const drop = Math.max(0, z - 1.65) ** 2 * 1.1;
        for (let row = 0; row < (z < 1.1 ? 4 : 2); row++)
          add(side * 1.62, -0.3 + row * 0.075 + drop, z, { size: 1.05, accent: row === 0 });
      }
    }
    // Bridge
    for (let x = -0.2; x <= 0.2; x += step * 0.6)
      for (const y of [-0.3, -0.23]) add(x, y + x * x, -0.03, { size: 1.2, accent: true });
    return dots;
  },
  // A glint crossing both lenses
  glow(dot, time) {
    const at = (((dot.x + dot.y * 0.5 - time * 1.5) % 4.4) + 4.4) % 4.4;
    return 0.12 + 0.88 * Math.exp(-((at - 2.2) ** 2) * 2.2);
  },
};
