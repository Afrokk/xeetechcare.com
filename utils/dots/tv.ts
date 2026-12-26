import type { Model } from '@/types/dots';
import { createDots, grid, roundedRect } from './shapes';

const [WIDTH, HEIGHT] = [3.5, 1.97];

export const tv: Model = {
  pose: { yaw: 0.34, sway: 0.2, pitch: 0.08, roll: 0, scale: 0.9, y: -0.17 },
  build(step) {
    const { dots, add } = createDots();
    for (const [x, y] of grid(WIDTH - 0.14, HEIGHT - 0.14, step)) add(x, y, 0, { lit: true });
    for (const [x, y] of roundedRect(WIDTH, HEIGHT, 0.05, step * 0.6)) {
      add(x, y, -0.04, { size: 1.25, accent: true });
      add(x, y, 0.07, { accent: true });
    }
    // Feet
    for (const side of [-1, 1])
      for (let t = 0; t <= 1; t += step * 1.4)
        for (const z of [-0.36, 0.36])
          add(side * (1.12 + t * 0.12), HEIGHT / 2 + t * 0.24, z * t, { size: 1.25, accent: true });
    return dots;
  },
  glow: (dot, time) =>
    0.5 + 0.5 * Math.sin(dot.x * 2.1 + Math.sin(dot.y * 3 + time * 0.9) * 1.3 - time * 1.8),
};
