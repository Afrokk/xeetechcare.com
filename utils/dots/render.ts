import type { Dot, Model, Pose, Vec3 } from '@/types/dots';
import { rotate } from './shapes';

/** Builds a model with exactly `count` dots. */
export function fitDots(model: Model, count: number): Dot[] {
  let [fine, coarse] = [0.03, 0.3];
  for (let i = 0; i < 12; i++) {
    const middle = (fine + coarse) / 2;
    if (model.build(middle).length > count) fine = middle;
    else coarse = middle;
  }
  const built = model.build(coarse).slice(0, count);
  return Array.from({ length: count }, (_, i) => {
    const dot = built[i] ?? built[Math.floor(Math.random() * built.length)];
    return { dot, order: dot.x + dot.y * 0.2 + Math.random() * 0.5 };
  })
    .sort((a, b) => a.order - b.order)
    .map(({ dot }) => dot);
}

/** Projects a point onto the screen. `near` grows towards the viewer. */
export function createCamera(pose: Pose, time: number, tiltX: number, tiltY: number) {
  const turn = rotate(
    pose.yaw + Math.sin(time * 0.45) * pose.sway + tiltX * 0.45,
    pose.pitch + Math.sin(time * 0.6) * 0.05 + tiltY * 0.25,
  );
  const [sinRoll, cosRoll] = [Math.sin(pose.roll), Math.cos(pose.roll)];

  return (point: Vec3, normal?: Vec3) => {
    const [x, y, z] = turn(...point);
    const near = 5 / (5 + z);
    const facing = normal ? Math.min(1, Math.max(0.05, (0.2 - turn(...normal)[2]) / 0.5)) : 1;
    return {
      x: (x * cosRoll - y * sinRoll) * near * pose.scale,
      y: (x * sinRoll + y * cosRoll) * near * pose.scale + pose.y,
      near,
      facing,
    };
  };
}
