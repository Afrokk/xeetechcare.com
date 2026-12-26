<template>
  <span ref="root" class="kinetic">
    <span class="sr-only">{{ label }}</span>
    <span v-for="group in groups" :key="group.class" :class="group.class" aria-hidden="true">
      <span
        v-for="(line, l) in group.lines"
        :key="l"
        class="kinetic-line"
        :style="{ '--size': line.size, '--w': line.width }"
        :data-width="line.width"
      >
        <span
          v-for="(letter, i) in letters(line)"
          :key="i"
          class="kinetic-clip"
          :class="{ 'text-accent': letter.accent }"
        >
          <span
            class="kinetic-letter"
            :data-char="letter.char"
            :style="{ '--i': i + l * 3 }"
          ></span>
        </span>
      </span>
    </span>
  </span>
</template>

<script setup lang="ts">
interface Line {
  /** *Asterisks* mark the accent colour. */
  text: string;
  /** Percentage of the available width. */
  size: number;
  /** Letter width, from 62 to 125. */
  width: number;
}

const props = withDefaults(
  defineProps<{ label: string; lines: Line[]; smallLines?: Line[]; strength?: number }>(),
  {
    smallLines: undefined,
    strength: 45,
  },
);

const groups = computed(() =>
  props.smallLines
    ? [
        { class: 'hidden min-[450px]:block', lines: props.lines },
        { class: 'block min-[450px]:hidden', lines: props.smallLines },
      ]
    : [{ class: 'block', lines: props.lines }],
);

const root = ref<HTMLElement | null>(null);
let stop: (() => void) | undefined;

function letters(line: Line) {
  let accent = false;
  const result: { char: string; accent: boolean }[] = [];
  for (const char of line.text) {
    if (char === '*') accent = !accent;
    else result.push({ char, accent });
  }
  return result;
}

onMounted(() => {
  const element = root.value;
  if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rows = [...element.querySelectorAll<HTMLElement>('.kinetic-line')].map((line) => {
    const nodes = [...line.querySelectorAll<HTMLElement>('.kinetic-letter')];
    const base = Number(line.dataset.width);
    return { line, nodes, base, current: nodes.map(() => base) };
  });

  let pointer: number | null = null;
  let sweep = -0.2;
  let frame = 0;
  let running = false;
  const start = performance.now() + 500;

  const tick = (now: number) => {
    let moving = false;
    if (sweep < 1.2 && pointer === null) {
      sweep = -0.2 + Math.max(0, (now - start) / 1300) * 1.4;
      moving = true;
    }
    const at = pointer ?? sweep;
    const active = at > -0.2 && at < 1.2;

    for (const row of rows) {
      const count = row.nodes.length;
      const pull = row.nodes.map((_, i) =>
        active ? Math.exp(-(((i + 0.5) / count - at) ** 2) / 0.022) : 0,
      );
      const mean = pull.reduce((sum, value) => sum + value, 0) / count;
      row.nodes.forEach((node, i) => {
        const target = Math.min(125, Math.max(62, row.base + (pull[i] - mean) * props.strength));
        const next = row.current[i] + (target - row.current[i]) * 0.14;
        if (Math.abs(next - row.current[i]) > 0.05) {
          row.current[i] = next;
          node.style.fontStretch = `${next.toFixed(1)}%`;
          moving = true;
        }
      });
    }
    running = moving;
    if (moving) frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (running) return;
    running = true;
    frame = requestAnimationFrame(tick);
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const box = element.getBoundingClientRect();
    pointer = (event.clientX - box.left) / box.width;
    wake();
  };
  const leave = () => {
    pointer = null;
    sweep = 1.2;
    wake();
  };

  element.addEventListener('pointermove', move);
  element.addEventListener('pointerleave', leave);
  const observer = new IntersectionObserver((entries) => entries.at(-1)?.isIntersecting && wake());
  observer.observe(element);

  stop = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    element.removeEventListener('pointermove', move);
    element.removeEventListener('pointerleave', leave);
  };
});

onBeforeUnmount(() => stop?.());
</script>

<style scoped>
.kinetic {
  display: block;
  container-type: inline-size;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 0.76;
  user-select: none;
}

.kinetic-line {
  display: flex;
  justify-content: space-between;
  white-space: nowrap;
  font-size: calc(var(--size) * 1cqw);
}

.kinetic-line + .kinetic-line {
  margin-top: 0.06em;
}

.kinetic-clip {
  display: block;
  overflow-y: clip;
  padding-block: 0.14em 0.2em;
  margin-block: -0.14em -0.2em;
}

.kinetic-letter {
  display: block;
  white-space: pre;
  font-stretch: calc(var(--w) * 1%);
  animation: rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  animation-delay: calc(0.1s + var(--i) * 0.035s);
}

.kinetic-letter::before {
  content: attr(data-char);
}

@keyframes rise {
  from {
    transform: translateY(1.05em);
  }
}
</style>
