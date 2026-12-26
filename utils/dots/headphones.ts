import type { Shape } from '@/types/dots';
import { circle, createDots, disc } from './shapes';

export const headphones: Shape = {
  build(step) {
    const { dots, add } = createDots();
    for (const side of [-1, 1]) {
      for (const [z, y] of disc(0.94, step / 0.6)) {
        const bulge = 0.12 * (1 - z * z - y * y);
        add(side * (1.2 + bulge), 0.52 + y * 0.62, z * 0.5, { lit: true, normal: [side, 0, 0] });
      }
      const rim = (x: number, grow: number, size: number, accent = false) => {
        for (const [z, y] of circle(grow, step))
          add(side * x, 0.52 + y * 0.66, z * 0.54, { size, accent });
      };
      rim(1.2, 1, 1.25, true);
      rim(1.08, 1.02, 0.9);
      rim(0.96, 1, 1.05, true);
      rim(0.86, 0.9, 0.8);
      rim(0.78, 0.8, 0.8);
    }
    // Headband
    for (let a = 0; a <= Math.PI; a += step * 0.6)
      for (const z of [-0.16, -0.05, 0.05, 0.16])
        add(Math.cos(a) * 1.13, -Math.sin(a) * 1.12 - 0.02, z, {
          size: 1.1,
          accent: Math.abs(z) > 0.1,
        });
    return dots;
  },
  // Sound pulsing out of the cups
  glow: (dot, time) =>
    0.5 + 0.5 * Math.sin(Math.hypot((dot.y - 0.52) / 0.62, dot.z / 0.5) * 9 - time * 4.2),
};
