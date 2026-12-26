<template>
  <div
    ref="root"
    class="flex items-center gap-4"
    role="group"
    aria-label="What we cover"
    @pointerenter="(event) => (hovered = event.pointerType === 'mouse')"
    @pointerleave="hovered = false"
  >
    <p class="hidden w-36 text-right font-medium text-ink xl:block" aria-hidden="true">
      <Transition name="swap" mode="out-in">
        <span :key="gadget" class="block">{{ current.label }}</span>
      </Transition>
    </p>
    <ul class="flex gap-1 md:gap-1.5">
      <li v-for="option in options" :key="option.id">
        <button
          type="button"
          class="option"
          :aria-pressed="option.id === gadget"
          :aria-label="option.label"
          :title="option.label"
          @click="pick(option.id)"
        >
          <SiteIcon :name="option.id" />
          <span class="tracker"></span>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { Gadget } from '@/types/dots';
import { gsap } from 'gsap';

const gadget = defineModel<Gadget>({ required: true });
const props = defineProps<{ paused: boolean }>();

const options: { id: Gadget; label: string; seconds: number }[] = [
  { id: 'phones', label: 'Smartphones', seconds: 5.5 },
  { id: 'tv', label: 'TVs', seconds: 3.5 },
  { id: 'vacuum', label: 'Robot vacuums', seconds: 3.5 },
  { id: 'glasses', label: 'Smart glasses', seconds: 2.5 },
  { id: 'everything', label: 'Everything tech', seconds: 6.5 },
];
const current = computed(() => options.find((option) => option.id === gadget.value)!);

const root = ref<HTMLElement | null>(null);
const hovered = ref(false);
let elapsed = 0;

function setElapsed(seconds: number) {
  elapsed = seconds;
  root.value?.style.setProperty('--fill', String(elapsed / current.value.seconds));
}

function pick(id: Gadget) {
  gadget.value = id;
  setElapsed(0);
}

function tick(_time: number, delta: number) {
  if (hovered.value || props.paused) return;
  setElapsed(elapsed + Math.min(delta, 100) / 1000);
  if (elapsed < current.value.seconds) return;
  const next = (options.indexOf(current.value) + 1) % options.length;
  pick(options[next].id);
}

onMounted(() => {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.ticker.add(tick);
});
onBeforeUnmount(() => gsap.ticker.remove(tick));
</script>

<style scoped>
.option {
  display: grid;
  height: 2.75rem;
  width: 2.25rem;
  align-content: end;
  justify-items: center;
  gap: 0.5rem;
  font-size: 1.375rem;
  color: theme('colors.muted');
  transition: color 0.35s ease;
}

.option:hover {
  color: theme('colors.ink');
}

.option[aria-pressed='true'] {
  color: theme('colors.accent');
}

.tracker {
  position: relative;
  height: 2px;
  width: 100%;
  overflow: hidden;
  background: theme('colors.line');
}

.tracker::after {
  content: '';
  position: absolute;
  inset: 0;
  background: theme('colors.accent');
  transform: scaleX(0);
  transform-origin: left;
}

.option[aria-pressed='true'] .tracker::after {
  transform: scaleX(var(--fill, 1));
}

.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(0.5rem);
}

.swap-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}

@media (prefers-reduced-motion: reduce) {
  .option[aria-pressed='true'] .tracker::after {
    transform: none;
  }
}

@media (min-width: 768px) {
  .option {
    height: 3rem;
    width: 3rem;
    font-size: 1.625rem;
  }
}
</style>
