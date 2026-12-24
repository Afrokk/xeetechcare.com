<template>
  <section ref="root" class="hero">
    <div class="stage">
      <ClientOnly>
        <GadgetScene class="absolute inset-0" :gadget="gadget" :progress="progress" :room="room" />
      </ClientOnly>
      <div ref="title" class="wrap relative">
        <h1>
          <KineticText
            label="XEETECHCARE"
            :lines="[{ text: 'XEE*TECH*CARE', size: 15.89, width: 75 }]"
            :small-lines="[
              { text: 'XEE', size: 43.96, width: 105 },
              { text: '*TECH*', size: 43.96, width: 74 },
              { text: 'CARE', size: 43.96, width: 73 },
            ]"
          />
        </h1>
        <div
          class="arrive mt-6 flex flex-col justify-between gap-4 md:mt-8 lg:flex-row lg:items-center"
        >
          <p class="lede max-w-md !text-ink">{{ subheading }}</p>
          <div class="flex items-center justify-between gap-x-10">
            <GadgetPicker v-model="gadget" :paused="progress > 0.2" />
            <NuxtLink to="/work" class="link shrink-0 pb-1 font-medium text-accent">
              Work with us
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Gadget } from '@/types/dots';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

defineProps<{ subheading: string }>();

const gadget = ref<Gadget>('phones');
const progress = ref(0);
const title = ref<HTMLElement | null>(null);
const room = ref(0);

const root = useMotion(({ root: hero }) => {
  ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => (progress.value = self.progress),
  });
});

let sizes: ResizeObserver | undefined;
onMounted(() => {
  const { value: element } = title;
  if (!element) return;
  sizes = new ResizeObserver(() => (room.value = element.offsetTop));
  sizes.observe(element);
  sizes.observe(element.parentElement!);
});
onBeforeUnmount(() => sizes?.disconnect());
</script>

<style scoped>
.hero {
  height: 170svh;
}

.stage {
  position: sticky;
  top: 0;
  display: flex;
  height: 100svh;
  min-height: 34rem;
  flex-direction: column;
  justify-content: flex-end;
  overflow: clip;
  padding-bottom: clamp(1.5rem, 3vw, 2.5rem);
}

@media (prefers-reduced-motion: reduce) {
  .hero {
    height: 100svh;
  }
}
</style>
