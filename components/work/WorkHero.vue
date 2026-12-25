<template>
  <section ref="root" class="flex min-h-svh flex-col pb-[clamp(4rem,6vw,6rem)]">
    <div class="relative min-h-[clamp(15rem,62vw,19rem)] flex-1">
      <ClientOnly><RocketScene class="absolute inset-0" :progress="progress" /></ClientOnly>
    </div>
    <div class="wrap">
      <h1>
        <KineticText
          label="Work with us"
          :lines="[{ text: '*WORK* WITH US', size: 16.36, width: 72 }]"
          :small-lines="[
            { text: '*WORK*', size: 39.1, width: 72 },
            { text: 'WITH US', size: 29.3, width: 72 },
          ]"
        />
      </h1>
      <div
        class="arrive relative mt-[clamp(1.75rem,3vw,3rem)] grid max-w-[70rem] gap-5 md:grid-cols-2 md:gap-12"
      >
        <p class="lede !text-ink" v-html="description"></p>
        <p class="lede" v-html="subDescription"></p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ScrollTrigger } from 'gsap/ScrollTrigger';

defineProps<{ description: string; subDescription: string }>();

const progress = ref(0);

const root = useMotion(() => {
  ScrollTrigger.create({
    start: 0,
    end: () => window.innerHeight * 0.8,
    onUpdate: (self) => (progress.value = self.progress),
  });
});
</script>
