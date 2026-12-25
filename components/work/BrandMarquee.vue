<template>
  <div ref="root" class="marquee">
    <div ref="strip" class="strip">
      <ul v-for="copy in 2" :key="copy" class="set" :aria-hidden="copy === 2">
        <li v-for="brand in brands" :key="brand">
          <img
            :src="`/assets/img/brands/${brand.toLowerCase()}.svg`"
            :alt="copy === 1 ? brand : ''"
            class="logo"
          />
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap';

defineProps<{ brands: string[] }>();

const strip = ref<HTMLElement | null>(null);

const root = useMotion(() => {
  const row = strip.value;
  if (!row) return;
  const place = gsap.quickSetter(row, 'x', 'px');
  let loop = row.scrollWidth / 2;
  let offset = 0;
  let boost = 0; // from scrolling
  let lastY = window.scrollY;

  const sizes = new ResizeObserver(() => (loop = row.scrollWidth / 2));
  sizes.observe(row);

  const tick = (_time: number, elapsed: number) => {
    const seconds = Math.min(elapsed, 100) / 1000;
    const scrolled = Math.abs(window.scrollY - lastY) / Math.max(seconds, 0.001);
    lastY = window.scrollY;
    boost += (Math.min(scrolled / 350, 6) - boost) * Math.min(1, seconds * 5);
    offset = (offset + (loop / 38) * (1 + boost) * seconds) % loop;
    place(-offset);
  };
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    sizes.disconnect();
  };
});
</script>

<style scoped>
.marquee {
  overflow: clip;
  border-block: 1px solid theme('colors.line');
  padding-block: clamp(2rem, 4.5vw, 4.5rem);
}

.strip {
  display: flex;
  width: max-content;
}

.set {
  --gap: clamp(3rem, 6.5vw, 7rem);
  display: flex;
  align-items: center;
  gap: var(--gap);
  padding-right: var(--gap);
}

.logo {
  height: clamp(2rem, 3.6vw, 3.75rem);
  width: auto;
  max-width: none;
  filter: grayscale(1) brightness(3.2);
}
</style>
