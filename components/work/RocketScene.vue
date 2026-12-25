<template>
  <canvas ref="canvas" class="block h-full w-full" aria-hidden="true"></canvas>
</template>

<script setup lang="ts">
import type { Dot } from '@/types/dots';
import { createCamera, ENGINES, fitDots, rocket } from '@/utils/dots';

const props = defineProps<{
  /** Scrolling from 0 to 1 flies the rocket off the right edge. */
  progress: number;
}>();

interface Spark {
  seed: number;
  engine: number;
  spread: number;
  drift: number;
  pace: number;
}

let body: Dot[] = [];
let sparks: Spark[] = [];
let start = 0;

function setUp(dots: number, exhaust: number) {
  body = fitDots(rocket, dots);
  sparks = Array.from({ length: exhaust }, (_, i) => ({
    seed: Math.random(),
    engine: ENGINES[i % 2],
    spread: (Math.random() + Math.random() - 1) * 1.2,
    drift: Math.random() * Math.PI * 2,
    pace: 0.75 + Math.random() * 0.5,
  }));
}

const { canvas } = useDotCanvas(({ time, width, height, small, still, tiltX, tiltY, plot }) => {
  if (!body.length) {
    setUp(small ? 850 : 1700, small ? 420 : 1100);
    start = time;
  }

  const waiting = still ? 0 : Math.max(0, 1 - (time - start) / 1.9) ** 4;
  const leaving = props.progress ** 1.6;
  const scale = Math.min(height * 0.31, width * (small ? 0.2 : 0.13));
  const unit = scale / (small ? 80 : 120);
  const project = createCamera(rocket.pose, time, tiltX, tiltY);
  const centerX =
    width * ((small ? 0.62 : 0.74) - waiting * 1.05 + leaving * 0.75) +
    Math.sin(time * 0.8) * scale * 0.05;
  const centerY =
    height * (0.52 + waiting * 0.3 - leaving * 0.35) + Math.sin(time * 1.3) * scale * 0.05;

  for (const { seed, engine, spread, drift, pace } of sparks) {
    const life = (seed + time * 0.34 * pace) % 1;
    const nozzle = project([-1.05, 0.3, engine]);
    const reach = life ** 1.25 * width * 0.95;
    const fan = spread * (0.1 + life * 1.5) * 0.55;
    const sway = Math.sin(life * 9 - time * 2.4 + drift * 0.25) * life * 0.16;
    plot(
      centerX + nozzle.x * scale - reach,
      centerY + (nozzle.y + fan + sway) * scale + reach * 0.16 * (1 - life * 0.75),
      (1.9 - life * 1.1) * unit,
      (1 - life) ** 1.3 * 0.95,
      life < 0.3 + spread * 0.12,
    );
  }

  for (const dot of body) {
    const { x, y, near, facing } = project([dot.x, dot.y, dot.z], dot.normal);
    const glow = rocket.glow(dot, time);
    plot(
      centerX + x * scale,
      centerY + y * scale,
      dot.size * near * (dot.lit ? 0.6 + glow : 1.15) * unit,
      (dot.lit ? 0.25 + glow * 0.7 : near * 0.95) * facing,
      dot.accent,
    );
  }
});
</script>
