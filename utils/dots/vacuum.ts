import type { Model } from '@/types/dots';
import { circle, createDots, disc, TAU } from './shapes';

const [RADIUS, TOP, BOTTOM] = [1.3, -0.16, 0.16];
const TURRET = { z: 0.3, radius: 0.3, top: -0.32 };

export const vacuum: Model = {
  pose: { yaw: 0, sway: 0.5, pitch: 0.72, roll: -0.05, scale: 1.04, y: -0.04 },
  build(step) {
    const { dots, add } = createDots();
    for (const [x, z] of disc(RADIUS - 0.09, step)) {
      const onTurret = Math.hypot(x, z - TURRET.z) < TURRET.radius - 0.03;
      add(x, onTurret ? TURRET.top : TOP, z, { lit: true, normal: [0, -1, 0] });
    }

    const ring = (radius: number, y: number, z: number, size: number, accent = true) => {
      for (const [dx, dz] of circle(radius, step * (accent ? 0.6 : 1)))
        add(dx, y, z + dz, { size, accent, normal: [dx / radius, -0.8, dz / radius] });
    };
    ring(RADIUS, TOP, 0, 1.25);
    for (let y = TOP + step; y < BOTTOM; y += step) ring(RADIUS, y, 0, 0.8, false);
    ring(RADIUS, BOTTOM, 0, 1);
    ring(TURRET.radius, TURRET.top, TURRET.z, 1.2);
    ring(TURRET.radius, (TURRET.top + TOP) / 2, TURRET.z, 0.9);
    ring(TURRET.radius, TOP, TURRET.z, 1);
    ring(0.1, TOP, -0.78, 1);
    return dots;
  },
  // The laser scanner sweeping round
  glow(dot, time) {
    const angle = Math.atan2(dot.z - TURRET.z, dot.x) - time * 1.5;
    return ((((angle % TAU) + TAU) % TAU) / TAU) ** 2.4;
  },
};
