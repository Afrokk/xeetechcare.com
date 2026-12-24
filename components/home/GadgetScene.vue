<template>
  <canvas ref="canvas" class="block h-full w-full" aria-hidden="true"></canvas>
</template>

<script setup lang="ts">
import type { Dot, Gadget } from '@/types/dots';
import { createCamera, fitDots, gadgets, smooth } from '@/utils/dots';

const props = defineProps<{
  gadget: Gadget;
  /** Scrolling from 0 to 1 scatters the gadget into a field of dots. */
  progress: number;
  /** Height free above the title. */
  room: number;
}>();

interface Particle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  accent: boolean;
  speed: number;
  fieldX: number;
  fieldZ: number;
  delay: number;
}

let models: Record<Gadget, Dot[]>;
let particles: Particle[] = [];
let shown: Gadget | undefined;
let shownAt = 0;

const backgroundDots = Array.from({ length: 70 }, (_, i) => ({
  x: Math.random(),
  y: Math.random(),
  depth: 0.4 + Math.random() * 0.9,
  accent: i % 6 === 0,
}));

function setUp(count: number) {
  models = {
    phones: fitDots(gadgets.phones, count),
    tv: fitDots(gadgets.tv, count),
    vacuum: fitDots(gadgets.vacuum, count),
    glasses: fitDots(gadgets.glasses, count),
    everything: fitDots(gadgets.everything, count),
  };
  const columns = Math.ceil(Math.sqrt(count * 2.4));
  const rows = Math.ceil(count / columns);
  const slots = Array.from({ length: count }, (_, i) => i).sort(() => Math.random() - 0.5);
  particles = slots.map((slot) => ({
    x: 0,
    y: 0,
    size: 1,
    alpha: 0,
    accent: false,
    speed: 3.2 + Math.random() * 5,
    fieldX: ((slot % columns) / columns - 0.5) * 11,
    fieldZ: (Math.floor(slot / columns) / rows) * 8 - 1.5,
    delay: Math.random(),
  }));
}

const { canvas, repaint } = useDotCanvas((frame) => {
  const { time, delta, width, height, small, still, tiltX, tiltY, plot } = frame;
  const starting = !particles.length;
  if (starting) setUp(small ? 1700 : 3600);

  const top = small ? 60 : 72;
  const room = Math.max(120, props.room - top);
  const centerX = width / 2;
  const centerY = top + room / 2;
  const scale = Math.min(room / 2.55, width * 0.21);
  const unit = scale / (small ? 88 : 150);

  if (shown !== props.gadget) {
    shown = props.gadget;
    shownAt = time;
    if (!starting) frame.ripple(centerX, centerY);
  }

  const model = gadgets[shown];
  const dots = models[shown];
  const project = createCamera(model.pose, time, tiltX, tiltY);
  const age = still ? Infinity : time - shownAt;
  const place = model.place?.(time, age);
  const swirl = 0.7 * Math.exp(-age * 1.6);
  const gathered = 1 - smooth((props.progress - 0.25) / 0.6);

  for (const { x, y, depth, accent } of backgroundDots) {
    plot(
      ((x + time * 0.006 * depth) % 1) * width - tiltX * depth * 40,
      y * height + Math.sin(time * 0.5 + x * 20) * 8 - tiltY * depth * 24,
      depth * (small ? 0.72 : 1),
      (0.14 + depth * 0.22) * gathered,
      accent,
    );
  }

  particles.forEach((particle, i) => {
    const dot = dots[i];
    const { fieldX, fieldZ, speed, delay } = particle;

    const far = 5 / (5 + fieldZ);
    const swell =
      0.16 * (Math.sin(fieldX * 0.9 + time * 0.9) + Math.cos(fieldZ * 1.1 + time * 0.7));
    const field = {
      x: centerX + fieldX * far * width * 0.13,
      y: height * 0.42 + (1.15 + swell) * far * height * 0.3,
      size: far * 1.15 * unit,
      alpha: Math.min(1, far * 0.42),
    };

    const goal = project(place ? place(dot) : [dot.x, dot.y, dot.z], dot.normal);
    const glow = model.glow(dot, time);
    const goalSize = dot.size * goal.near * (dot.lit ? 0.5 + glow * 1.15 : 1.15) * unit;
    const goalAlpha = (dot.lit ? 0.18 + glow * 0.75 : goal.near * 0.95) * goal.facing;

    if (starting) {
      particle.x = (field.x - centerX) / scale;
      particle.y = (field.y - centerY) / scale;
      particle.size = field.size;
    }
    const ease = still ? 1 : 1 - Math.exp(-speed * delta);
    const [dx, dy] = [goal.x - particle.x, goal.y - particle.y];
    particle.x += (dx + dy * swirl) * ease;
    particle.y += (dy - dx * swirl) * ease;
    particle.size += (goalSize - particle.size) * ease;
    particle.alpha += (goalAlpha - particle.alpha) * ease;
    if (still || Math.random() < delta * 5) particle.accent = dot.accent;

    const mix = smooth(gathered * 1.7 - delay * 0.7);
    plot(
      field.x + (centerX + particle.x * scale - field.x) * mix,
      field.y + (centerY + particle.y * scale - field.y) * mix,
      field.size + (particle.size - field.size) * mix,
      field.alpha + (particle.alpha - field.alpha) * mix,
      particle.accent,
    );
  });
});

watch(() => [props.gadget, props.room], repaint);
</script>
