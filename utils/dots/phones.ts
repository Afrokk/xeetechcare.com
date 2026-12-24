import type { Model, Vec3 } from '@/types/dots';
import { circle, createDots, grid, insideRoundedRect, roundedRect, smooth } from './shapes';

const [FOLDABLE, IPHONE, GALAXY] = [0, 1, 2];
const HALF_WIDTH = 1.02;

type Circle = [x: number, y: number, radius: number];

const IPHONE_LENSES: Circle[] = [
  [-0.27, -0.88, 0.125],
  [-0.27, -0.58, 0.125],
  [0.02, -0.73, 0.125],
  [0.33, -0.88, 0.04],
];

const GALAXY_LENSES: Circle[] = [
  [-0.37, -0.86, 0.088],
  [-0.37, -0.6, 0.088],
  [-0.37, -0.34, 0.088],
  [-0.12, -0.47, 0.06],
  [-0.12, -0.73, 0.028],
];

function foldable(step: number) {
  const { dots, add } = createDots();
  const height = 2.2;
  for (const side of [-1, 1])
    for (let x = step / 2; x < HALF_WIDTH - 0.05; x += step)
      for (let y = -height / 2 + 0.07; y < height / 2 - 0.05; y += step)
        if (insideRoundedRect(x, y, HALF_WIDTH * 2 - 0.1, height - 0.1, 0.12))
          add(side * x, y, 0, { lit: true });
  for (const [x, y] of roundedRect(HALF_WIDTH * 2, height, 0.17, step * 0.6)) {
    add(x, y, -0.035, { size: 1.25, accent: true });
    add(x, y, 0.035, { accent: true });
  }
  return dots;
}

function phoneBack(
  step: number,
  [width, height, radius]: Vec3,
  lenses: Circle[],
  inCameraArea: (x: number, y: number) => boolean,
) {
  const { dots, add } = createDots();
  for (const [x, y] of grid(width - 0.16, height - 0.16, step))
    if (insideRoundedRect(x, y, width - 0.1, height - 0.1, radius - 0.05) && !inCameraArea(x, y))
      add(x, y, -0.05, { lit: true });
  for (const [x, y] of roundedRect(width, height, radius, step * 0.6)) {
    add(x, y, -0.05, { size: 1.25, accent: true });
    add(x, y, 0.05, { accent: true });
  }
  for (const [cx, cy, r] of lenses) {
    for (const [x, y] of circle(r, step * 0.62))
      add(cx + x, cy + y, -0.12, { size: 1.15, accent: true });
    if (r > 0.05)
      for (const [x, y] of circle(r / 2, step * 0.62)) add(cx + x, cy + y, -0.12, { size: 0.95 });
  }
  return { dots, add };
}

function iphone(step: number) {
  const { dots, add } = phoneBack(step, [1.04, 2.14, 0.2], IPHONE_LENSES, (_, y) => y < -0.46);
  for (const [x, y] of roundedRect(0.92, 0.6, 0.17, step * 0.7))
    add(x, y - 0.73, -0.09, { size: 0.95 });
  return dots;
}

function galaxy(step: number) {
  const { dots, add } = phoneBack(
    step,
    [1.12, 2.24, 0.13],
    GALAXY_LENSES,
    (x, y) =>
      insideRoundedRect(x + 0.37, y + 0.6, 0.32, 0.84, 0.16) ||
      GALAXY_LENSES.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r + 0.04),
  );
  for (const [x, y] of roundedRect(0.27, 0.79, 0.135, step * 0.7))
    add(x - 0.37, y - 0.6, -0.09, { size: 0.8 });
  return dots;
}

export const phones: Model = {
  pose: { yaw: -0.06, sway: 0.1, pitch: 0.1, roll: -0.03, scale: 0.95, y: 0 },
  build: (step) =>
    [foldable, iphone, galaxy].flatMap((build, part) =>
      build(step).map((dot) => ({ ...dot, part })),
    ),
  glow(dot, time) {
    if (dot.part === FOLDABLE)
      return 0.5 + 0.5 * Math.sin(Math.hypot(dot.x - 0.2, dot.y + 0.3) * 5.5 - time * 1.7);
    const lean = dot.part === IPHONE ? 1.4 : -1.4;
    return 0.35 + 0.35 * Math.sin(dot.y * 2.6 + dot.x * lean - time * 1.6);
  },
  place(time, age) {
    const fold = 0.994 * (1 - smooth((age - 0.6) / 1.5));
    const [foldCos, foldSin] = [Math.cos(fold), Math.sin(fold)];
    const beside = (side: number, phase: number) => {
      const turn = -side * (0.3 + Math.sin(time * 0.55 + phase) * 0.16);
      return {
        x: side * (HALF_WIDTH * foldCos + 0.78),
        y: Math.sin(time * 0.95 + phase) * 0.05,
        cos: Math.cos(turn),
        sin: Math.sin(turn),
      };
    };
    const [left, right] = [beside(-1, 0), beside(1, 1.9)];

    return (dot) => {
      if (dot.part === FOLDABLE) {
        const x = Math.abs(dot.x);
        return [
          (Math.sign(dot.x) || 1) * (x * foldCos - dot.z * foldSin),
          dot.y,
          (x - 0.35) * foldSin + dot.z * foldCos,
        ];
      }
      const { x, y, cos, sin } = dot.part === GALAXY ? right : left;
      return [x + dot.x * cos + dot.z * sin, y + dot.y, 0.3 - dot.x * sin + dot.z * cos];
    };
  },
};
