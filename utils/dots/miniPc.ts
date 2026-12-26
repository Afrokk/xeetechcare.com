import type { Shape } from '@/types/dots';
import { circle, createDots, grid, insideRoundedRect, roundedRect, sheen } from './shapes';

const [WIDTH, HEIGHT, RADIUS] = [0.9, 0.3, 0.17];
const FRONT = -WIDTH / 2;

export const miniPc: Shape = {
  build(step) {
    const { dots, add } = createDots();
    for (const [x, z] of grid(WIDTH - 0.14, WIDTH - 0.14, step))
      if (insideRoundedRect(x, z, WIDTH - 0.1, WIDTH - 0.1, RADIUS) && Math.hypot(x, z) > 0.17)
        add(x, -HEIGHT / 2, z, { lit: true, normal: [0, -1, 0] });
    for (const [x, z] of circle(0.12, step * 0.6))
      add(x, -HEIGHT / 2, z, { size: 1.1, accent: true });

    for (const [x, z] of roundedRect(WIDTH, WIDTH, RADIUS, step * 0.6)) {
      add(x, -HEIGHT / 2, z, { size: 1.25, accent: true });
      add(x, HEIGHT / 2, z, { size: 1.1, accent: true, normal: [x / WIDTH, 0, z / WIDTH] });
    }
    for (const [x, z] of roundedRect(WIDTH, WIDTH, RADIUS, step)) {
      const behindPorts = z < FRONT + 0.01 && Math.abs(x) < 0.26;
      for (let y = -HEIGHT / 2 + step; y < HEIGHT / 2 - step * 0.5; y += step)
        if (!behindPorts)
          add(x, y, z, { size: 0.75, normal: [(x / WIDTH) * 2, 0, (z / WIDTH) * 2] });
    }

    // Ports and the power button
    for (const port of [-0.17, 0])
      for (const [x, y] of roundedRect(0.12, 0.06, 0.03, step * 0.5))
        add(port + x, y, FRONT - 0.01, { size: 0.95 });
    for (const [x, y] of circle(0.035, 0.025)) add(0.17 + x, y, FRONT - 0.01, { accent: true });
    return dots;
  },
  glow: sheen,
};
