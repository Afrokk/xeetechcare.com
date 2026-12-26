import type { Shape } from '@/types/dots';
import {
  alongPath,
  circle,
  createDots,
  grid,
  insideRoundedRect,
  sheen,
  TAU,
  type Point,
} from './shapes';

const STICKS: Point[] = [
  [-0.2, 0.05],
  [0.2, 0.05],
];
const PAD: Point = [-0.4, -0.18];
const BUTTONS: Point = [0.4, -0.18];

const near = (x: number, y: number, [cx, cy]: Point, distance: number) =>
  Math.hypot(x - cx, y - cy) < distance;

/** A rounded body with a grip hanging off each side. */
function inside(x: number, y: number) {
  if (insideRoundedRect(x, y + 0.1, 1.12, 0.52, 0.24)) return true;
  const [top, bottom]: Point[] = [
    [0.38, -0.04],
    [0.5, 0.36],
  ];
  const [dx, dy] = [bottom[0] - top[0], bottom[1] - top[1]];
  const along = ((Math.abs(x) - top[0]) * dx + (y - top[1]) * dy) / (dx * dx + dy * dy);
  const t = Math.min(1, Math.max(0, along));
  return near(Math.abs(x), y, [top[0] + dx * t, top[1] + dy * t], 0.17);
}

function outline(): Point[] {
  const path: Point[] = [];
  for (let a = 0; a <= TAU + 0.01; a += 0.02) {
    let r = 0.9;
    while (!inside(Math.cos(a) * r, Math.sin(a) * r)) r -= 0.01;
    path.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return path;
}

export const controller: Shape = {
  build(step) {
    const { dots, add } = createDots();
    for (const [x, y] of alongPath(outline(), step * 0.6)) {
      add(x, y, -0.07, { size: 1.25, accent: true });
      add(x, y, 0.07, { size: 0.9, accent: true });
    }
    for (const [x, y] of grid(1.4, 1.2, step)) {
      const covered =
        STICKS.some((stick) => near(x, y, stick, 0.16)) ||
        near(x, y, PAD, 0.17) ||
        near(x, y, BUTTONS, 0.17);
      if (inside(x * 1.08, y * 1.08) && !covered) add(x, y, -0.08, { lit: true });
    }

    const ring = ([cx, cy]: Point, radius: number, z: number, accent = false) => {
      for (const [x, y] of circle(radius, step * 0.6))
        add(cx + x, cy + y, z, { size: 1.05, accent });
    };
    for (const stick of STICKS) {
      ring(stick, 0.115, -0.1, true);
      ring(stick, 0.07, -0.2);
    }
    for (const [x, y] of circle(0.09, 1, 4)) ring([BUTTONS[0] + x, BUTTONS[1] + y], 0.038, -0.1);
    for (const [x, y] of grid(0.24, 0.24, step * 0.55))
      if (Math.min(Math.abs(x), Math.abs(y)) < 0.035)
        add(PAD[0] + x, PAD[1] + y, -0.1, { size: 1.1 });
    return dots;
  },
  glow: sheen,
};
