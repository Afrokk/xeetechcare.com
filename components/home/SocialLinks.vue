<template>
  <section ref="root" class="section" aria-labelledby="follow-heading">
    <h2 id="follow-heading" class="wrap display display-lg pb-10 md:pb-14" data-split>
      Follow along
    </h2>
    <ul class="border-t border-line">
      <li v-for="social in socials" :key="social.name" class="border-b border-line">
        <a
          :href="social.url"
          target="_blank"
          rel="me noopener"
          class="row"
          @pointerenter="aim"
          @pointerleave="aim"
        >
          <span class="wrap relative flex items-center justify-between gap-6 py-5 md:py-7">
            <span class="name display"
              ><SiteIcon :name="social.icon" class="mark" />{{ social.name }}</span
            >
            <span class="count text-right">
              <span class="display block text-3xl md:text-5xl">{{ compact(social.count) }}</span>
              <span class="unit text-sm text-muted md:text-base">{{ social.unit }}</span>
            </span>
          </span>
        </a>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
const root = useMotion();

// Makes the fill start from the edge the cursor crossed.
function aim(event: PointerEvent) {
  const row = event.currentTarget as HTMLElement;
  const box = row.getBoundingClientRect();
  const fromTop = event.clientY < box.top + box.height / 2;
  row.style.setProperty('--edge', fromTop ? 'top' : 'bottom');
}
</script>

<style scoped>
.row {
  position: relative;
  display: block;
  overflow: hidden;
}

.row::before {
  content: '';
  position: absolute;
  inset: 0;
  background: theme('colors.accent');
  transform: scaleY(0);
  transform-origin: var(--edge, bottom);
  transition: transform 0.5s theme('transitionTimingFunction.out');
}

.name {
  display: flex;
  align-items: center;
  gap: 0.24em;
  font-size: clamp(2.5rem, 9vw, 8.5rem);
}

.name,
.count,
.unit {
  transition-property: font-stretch, color;
  transition-duration: 0.5s;
}

.name .mark {
  height: 0.62em;
  width: 0.72em;
  color: theme('colors.accent');
  transition:
    color 0.5s,
    transform 0.6s theme('transitionTimingFunction.out');
}

.row:focus-visible {
  outline-offset: -4px;
}

.row:focus-visible::before {
  transform: scaleY(1);
}

.row:focus-visible :is(.name, .count, .unit, .mark) {
  color: theme('colors.ground');
}

@media (hover: hover) {
  .row:hover::before {
    transform: scaleY(1);
  }

  .row:hover .name {
    font-stretch: 92%;
  }

  .row:hover :is(.name, .count, .unit, .mark) {
    color: theme('colors.ground');
  }

  .row:hover .mark {
    transform: rotate(-8deg) scale(1.12);
  }
}
</style>
