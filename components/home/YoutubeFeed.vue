<template>
  <section ref="root" class="pb-section" aria-labelledby="youtube-heading">
    <div class="wrap flex flex-col items-start gap-6 pb-10 md:pb-14">
      <h2 id="youtube-heading" class="display display-lg lg:whitespace-nowrap" data-split>
        Latest on
        <span class="text-accent">YouTube</span>
      </h2>
      <a
        :href="youtube.url"
        target="_blank"
        rel="noopener"
        class="link inline-flex items-center gap-1.5 pb-1"
      >
        See all videos <SiteIcon name="arrow" />
      </a>
    </div>

    <p v-if="failed" class="wrap lede">
      The latest videos couldn't load just now.
      <a :href="youtube.url" target="_blank" rel="noopener" class="text-accent underline">
        Watch them on YouTube</a
      >.
    </p>

    <template v-else>
      <div ref="feature" class="wrap">
        <VideoPlayer
          v-if="videos.length"
          :id="videos[0].id"
          :key="videos[0].id"
          :title="videos[0].title"
        />
        <div v-else class="aspect-video animate-pulse bg-panel"></div>
        <h3 class="mt-5 min-h-[2lh] max-w-4xl text-2xl font-semibold leading-tight md:text-4xl">
          {{ videos[0]?.title }}
        </h3>
      </div>

      <ul class="wrap mt-14 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="i in 4" :key="i" data-reveal>
          <a
            v-if="videos[i]"
            :href="`https://www.youtube.com/watch?v=${videos[i].id}`"
            target="_blank"
            rel="noopener"
            class="group block"
          >
            <div class="aspect-video overflow-hidden bg-panel">
              <img
                :src="`https://i.ytimg.com/vi/${videos[i].id}/mqdefault.jpg`"
                alt=""
                width="320"
                height="180"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
            </div>
            <h3
              class="mt-4 font-medium leading-snug transition-colors duration-300 group-hover:text-accent"
            >
              {{ videos[i].title }}
            </h3>
          </a>
          <div v-else class="aspect-video animate-pulse bg-panel"></div>
        </li>
      </ul>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { Video } from '@/types/video';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const youtube = socials[0];
const { data: videos, refresh } = await useFetch<Video[]>('/api/getVideos', { default: () => [] });
const failed = ref(false);
const feature = ref<HTMLElement | null>(null);

const root = useMotion(({ desktop }) => {
  const frame = feature.value;
  if (!frame) return;
  gsap.fromTo(
    frame,
    { clipPath: desktop ? 'inset(12% 22% 12% 22%)' : 'inset(6% 8% 6% 8%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 25%', scrub: 0.5 },
    },
  );
});

// fetch again for the newest videos.
onMounted(async () => {
  const built = videos.value;
  await refresh();
  if (!videos.value.length) videos.value = built;
  failed.value = !videos.value.length;
  await nextTick();
  ScrollTrigger.refresh();
});
</script>
