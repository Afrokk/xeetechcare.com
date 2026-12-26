import type { Dot, Shape, Vec3 } from '@/types/dots';

export type Point = [x: number, y: number];

export const TAU = Math.PI * 2;

export function smooth(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

export function createDots() {
  const dots: Dot[] = [];
  const add = (x: number, y: number, z: number, extra: Partial<Dot> = {}) =>
    dots.push({ x, y, z, size: 1, accent: false, lit: false, part: 0, ...extra });
  return { dots, add };
}

export function circle(radius: number, gap: number, min = 6): Point[] {
  const count = Math.max(min, Math.round((TAU * radius) / gap));
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * TAU;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });
}

export function disc(radius: number, gap: number): Point[] {
  const points: Point[] = [];
  for (let r = radius; r > 0.02; r -= gap) points.push(...circle(r, gap, 1));
  return points;
}

export function grid(width: number, height: number, gap: number): Point[] {
  const points: Point[] = [];
  for (let x = -width / 2; x <= width / 2; x += gap)
    for (let y = -height / 2; y <= height / 2; y += gap) points.push([x, y]);
  return points;
}

export function roundedRect(width: number, height: number, radius: number, gap: number): Point[] {
  const points: Point[] = [];
  const [w, h] = [width / 2 - radius, height / 2 - radius];
  for (let x = -w; x <= w; x += gap) points.push([x, -height / 2], [x, height / 2]);
  for (let y = -h; y <= h; y += gap) points.push([-width / 2, y], [width / 2, y]);
  for (let a = 0; a < Math.PI / 2; a += gap / radius) {
    const [x, y] = [w + Math.cos(a) * radius, h + Math.sin(a) * radius];
    points.push([x, y], [-x, y], [x, -y], [-x, -y]);
  }
  return points;
}

export function insideRoundedRect(
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const dx = Math.max(0, Math.abs(x) - (width / 2 - radius));
  const dy = Math.max(0, Math.abs(y) - (height / 2 - radius));
  return Math.hypot(dx, dy) <= radius;
}

/** Evenly spaced points along a path. */
export function alongPath(path: Point[], gap: number): Point[] {
  const points = [path[0]];
  let walked = 0;
  for (let i = 1; i < path.length; i++) {
    const [[ax, ay], [bx, by]] = [path[i - 1], path[i]];
    const length = Math.hypot(bx - ax, by - ay);
    for (let at = gap - walked; at <= length; at += gap)
      points.push([ax + ((bx - ax) * at) / length, ay + ((by - ay) * at) / length]);
    walked = (walked + length) % gap;
  }
  return points;
}

export function rotate(yaw: number, pitch: number) {
  const [sinYaw, cosYaw] = [Math.sin(yaw), Math.cos(yaw)];
  const [sinPitch, cosPitch] = [Math.sin(pitch), Math.cos(pitch)];
  return (x: number, y: number, z: number): Vec3 => {
    const depth = z * cosYaw - x * sinYaw;
    return [
      x * cosYaw + z * sinYaw,
      y * cosPitch - depth * sinPitch,
      y * sinPitch + depth * cosPitch,
    ];
  };
}

/** A band of light sweeping across the surface. */
export const sheen: Shape['glow'] = (dot, time) =>
  0.42 + 0.42 * Math.sin(dot.x * 3.4 + dot.y * 2 + dot.z * 1.5 - time * 2);
