import type { Shape } from '@/types/dots';
import { circle, createDots, disc, grid, roundedRect } from './shapes';

const ROTOR = { x: 0.56, z: 0.42 };

export const drone: Shape = {
  build(step) {
    const { dots, add } = createDots();
    for (const [x, z] of roundedRect(0.34, 0.56, 0.12, step * 0.6)) {
      add(x, -0.05, z, { size: 1.15, accent: true });
      add(x, 0.09, z, { accent: true });
    }
    for (const [x, z] of grid(0.21, 0.44, step)) add(x, -0.06, z);
    // Camera
    for (const [x, y] of circle(0.08, step * 0.6)) add(x, 0.16 + y, -0.32, { size: 1.1 });

    for (const x of [-ROTOR.x, ROTOR.x])
      for (const z of [-ROTOR.z, ROTOR.z]) {
        for (let t = 0.28; t <= 1; t += step) add(x * t, -0.05 * t, z * t, { size: 1.15 });
        for (const [dx, dz] of circle(0.31, step * 0.6))
          add(x + dx, -0.1, z + dz, { size: 1.1, accent: true });
        for (const [dx, dz] of disc(0.25, step)) add(x + dx, -0.1, z + dz, { lit: true });
      }
    return dots;
  },
  // Spinning blades
  glow({ x, z }, time) {
    const angle = Math.atan2(z - Math.sign(z) * ROTOR.z, x - Math.sign(x) * ROTOR.x);
    return Math.cos(angle - time * 7 * Math.sign(x * z)) ** 6;
  },
};
