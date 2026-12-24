import type { Model, Shape } from '@/types/dots';
import { car } from './car';
import { controller } from './controller';
import { drone } from './drone';
import { headphones } from './headphones';
import { miniPc } from './miniPc';
import { rotate } from './shapes';

interface Item {
  shape: Shape;
  x: number;
  y: number;
  scale: number;
  yaw: number;
  pitch: number;
}

const items: Item[] = [
  { shape: car, x: 0.08, y: 0.45, scale: 0.88, yaw: -0.46, pitch: 0.26 },
  { shape: drone, x: 0, y: -0.7, scale: 0.84, yaw: 0.3, pitch: 0.55 },
  { shape: headphones, x: -1.64, y: -0.27, scale: 0.5, yaw: -0.72, pitch: 0.1 },
  { shape: controller, x: 1.6, y: -0.5, scale: 0.86, yaw: 0.35, pitch: -0.12 },
  { shape: miniPc, x: 1.66, y: 0.52, scale: 0.72, yaw: 0.62, pitch: 0.5 },
];

export const everything: Model = {
  pose: { yaw: 0, sway: 0.09, pitch: 0.04, roll: 0, scale: 0.98, y: 0 },
  build: (step) =>
    items.flatMap(({ shape, scale, yaw, pitch }, part) => {
      const turn = rotate(yaw, pitch);
      return shape
        .build(step / scale)
        .map((dot) => ({ ...dot, part, normal: dot.normal && turn(...dot.normal) }));
    }),
  glow: (dot, time) => items[dot.part].shape.glow(dot, time),
  place(time) {
    const placed = items.map(({ x, y, scale, yaw, pitch }, i) => ({
      x,
      y: y + Math.sin(time * 0.9 + i * 1.7) * 0.045,
      scale,
      turn: rotate(yaw + Math.sin(time * 0.6 + i * 2.1) * 0.16, pitch),
    }));
    return (dot) => {
      const { x, y, scale, turn } = placed[dot.part];
      const [dx, dy, dz] = turn(dot.x, dot.y, dot.z);
      return [x + dx * scale, y + dy * scale, dz * scale];
    };
  },
};
