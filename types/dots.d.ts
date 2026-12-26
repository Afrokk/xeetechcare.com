export type Vec3 = [x: number, y: number, z: number];

/** x,y z coordinates. */
export interface Dot {
  x: number;
  y: number;
  z: number;
  size: number;
  accent: boolean;
  /** Brightness follows the model's `glow`. */
  lit: boolean;
  /** Dots facing away from the viewer are dimmed. */
  normal?: Vec3;
  /** Which piece it belongs to, in models made of several. */
  part: number;
}

export interface Pose {
  yaw: number;
  sway: number;
  pitch: number;
  roll: number;
  scale: number;
  y: number;
}

export interface Shape {
  build: (step: number) => Dot[];
  glow: (dot: Dot, time: number) => number;
}

export interface Model extends Shape {
  pose: Pose;
  /** Positions the dots of a model with moving parts. */
  place?: (time: number, age: number) => (dot: Dot) => Vec3;
}

export type Gadget = 'phones' | 'tv' | 'vacuum' | 'glasses' | 'everything';
