import type { Model } from '@/types/dots';
import { alongPath, circle, createDots, grid, type Point } from './shapes';

const [NOSE, TAIL, NOTCH, WING] = [1.5, -0.95, -0.42, 1.12];
const OUTLINE: Point[] = [
  [NOSE, 0],
  [TAIL, WING],
  [NOTCH, 0],
  [TAIL, -WING],
  [NOSE, 0],
];

export const ENGINES = [-0.42, 0.42];

export const rocket: Model = {
  pose: { yaw: 0.3, sway: 0.1, pitch: 0.85, roll: -0.2, scale: 1, y: 0 },
  build(step) {
    const { dots, add } = createDots();
    const [length, middle] = [NOSE - TAIL, (NOSE + TAIL) / 2];
    for (const [dx, z] of grid(length, WING * 2, step)) {
      const x = middle + dx;
      const edge = ((NOSE - x) / length) * WING - 0.06;
      const notch = x < NOTCH ? ((NOTCH - x) / (NOTCH - TAIL)) * WING + 0.05 : 0;
      if (Math.abs(z) < edge && Math.abs(z) >= notch)
        add(x, -0.14, z, { lit: true, normal: [0, -1, 0] });
    }
    for (const [x, z] of alongPath(OUTLINE, step * 0.55)) {
      add(x, -0.14, z, { size: 1.3, accent: true });
      add(x, 0, z, { size: 0.8, accent: true });
      add(x, 0.14, z, { size: 1.05, accent: true });
    }
    for (const engine of ENGINES)
      for (let x = -0.98; x < -0.3; x += step * 0.9) {
        const nozzle = x < -0.9;
        for (const [z, y] of circle(0.17, step))
          add(x, 0.3 + y, engine + z, {
            size: nozzle ? 1.3 : 0.9,
            accent: nozzle,
            normal: [0, y / 0.17, z / 0.17],
          });
      }
    return dots;
  },
  glow: (dot, time) => 0.5 + 0.5 * Math.sin(dot.x * 4.2 + Math.abs(dot.z) * 3 + time * 5),
};
