import type { Shape } from '@/types/dots';
import { alongPath, circle, createDots, sheen, type Point } from './shapes';

// From the front bumper, over the roof, to the back bumper
const PROFILE = smoothPath([
  [-1.13, 0.22],
  [-1.18, 0.08],
  [-1.08, -0.04],
  [-0.55, -0.14],
  [-0.12, -0.38],
  [0.24, -0.43],
  [0.7, -0.29],
  [1.06, -0.19],
  [1.17, -0.02],
  [1.13, 0.22],
]);
const WHEELS = { at: [-0.71, 0.73], y: 0.22, radius: 0.2 };
const [WINDOW_LINE, FLOOR] = [-0.12, 0.24];

/** A Catmull-Rom curve through the points. */
function smoothPath(points: Point[]): Point[] {
  const path: Point[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [
      points[i - 1] ?? points[i],
      points[i],
      points[i + 1],
      points[i + 2] ?? points[i + 1],
    ];
    const at = (axis: 0 | 1, t: number) =>
      0.5 *
      (2 * b[axis] +
        (c[axis] - a[axis]) * t +
        (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t +
        (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * t ** 3);
    for (let t = 0; t < 1; t += 0.05) path.push([at(0, t), at(1, t)]);
  }
  return [...path, points[points.length - 1]];
}

/** Half the car's width at a height. The cabin narrows towards the roof. */
const halfWidth = (y: number) => 0.5 - Math.max(0, WINDOW_LINE - y) * 0.45;

const roofAt = (x: number) =>
  Math.min(...PROFILE.filter(([px]) => Math.abs(px - x) < 0.035).map(([, y]) => y));

const clearOfWheels = (x: number, y: number) =>
  WHEELS.at.every((at) => Math.hypot(x - at, y - WHEELS.y) > WHEELS.radius + 0.05);

export const car: Shape = {
  build(step) {
    const { dots, add } = createDots();

    // Side panel, leaving out the windows
    for (let x = -1.12; x < 1.13; x += step) {
      const roof = roofAt(x);
      const windowTop = x > -0.4 && x < 0.72 ? roof + 0.05 : Infinity;
      for (let y = FLOOR - 0.03; y > roof + 0.03; y -= step) {
        const inWindow = y > windowTop && y < WINDOW_LINE - 0.01;
        if (!inWindow && clearOfWheels(x, y))
          add(x, y, -halfWidth(y), { lit: true, normal: [0, 0, -1] });
      }
    }

    // Bonnet, roof and boot
    const spine = alongPath(PROFILE, step);
    spine.forEach(([x, y], i) => {
      const [ax, ay] = spine[i - 1] ?? [x, y];
      const [bx, by] = spine[i + 1] ?? [x, y];
      const length = Math.hypot(bx - ax, by - ay);
      const width = halfWidth(y);
      for (let z = -width + step; z < width - step * 0.5; z += step)
        add(x, y, z, { lit: true, normal: [(by - ay) / length, (ax - bx) / length, 0] });
    });

    for (const [x, y] of alongPath(PROFILE, step * 0.55)) {
      add(x, y, -halfWidth(y), { size: 1.25, accent: true });
      // The roof hides the rest of the far edge.
      if (x < 0.2) add(x, y, halfWidth(y), { size: 0.85, accent: true });
    }
    for (let x = -1.12; x < 1.13; x += step * 0.6) {
      if (clearOfWheels(x, WHEELS.y)) add(x, FLOOR, -0.5, { size: 1.1, accent: true });
      if (x > -0.37 && x < 0.72) add(x, WINDOW_LINE, -halfWidth(WINDOW_LINE), { size: 0.95 });
    }

    for (const at of WHEELS.at)
      for (const scale of [1, 0.62, 0.2])
        for (const [x, y] of circle(WHEELS.radius * scale, step * 0.6))
          add(at + x, WHEELS.y + y, -0.52, { size: scale === 1 ? 1.25 : 0.9, accent: scale === 1 });
    return dots;
  },
  glow: sheen,
};
