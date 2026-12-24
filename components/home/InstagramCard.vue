<template>
  <a
    :href="`https://www.instagram.com/${post.path}/`"
    target="_blank"
    rel="noopener"
    class="group block"
  >
    <div class="frame relative overflow-hidden bg-panel" :class="post.shape">
      <iframe
        ref="embed"
        :src="`https://www.instagram.com/${post.path}/embed/?cr=1&v=14&rd=${encodeURIComponent(site.url)}`"
        :title="post.caption"
        loading="lazy"
        tabindex="-1"
        aria-hidden="true"
        scrolling="no"
        class="embed"
        :class="{ ready }"
        @load="onLoad"
      ></iframe>
    </div>
    <p class="mt-4 flex items-center gap-2">
      <SiteIcon name="eye" class="text-xl text-muted" />
      <span class="display text-3xl text-accent">{{ compact(post.views) }}</span>
      <span class="text-muted">views</span>
    </p>
    <p class="mt-1.5 line-clamp-2 max-w-[26rem] leading-snug">{{ post.caption }}</p>
  </a>
</template>

<script setup lang="ts">
import type { InstagramPost } from '@/types/instagram';

defineProps<{ post: InstagramPost }>();

const embed = ref<HTMLIFrameElement | null>(null);
const ready = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

// Instagram sends its height once the post is drawn. Until then we hide the embed.
function onMessage(event: MessageEvent) {
  if (event.origin !== 'https://www.instagram.com') return;
  if (event.source !== embed.value?.contentWindow) return;
  if (String(event.data).includes('MEASURE')) ready.value = true;
}

function onLoad() {
  timer = setTimeout(() => (ready.value = true), 6000);
}

onMounted(() => window.addEventListener('message', onMessage));
onBeforeUnmount(() => {
  clearTimeout(timer);
  window.removeEventListener('message', onMessage);
});
</script>

<style scoped>
.frame {
  height: var(--card-height);
}

.tall {
  aspect-ratio: 4 / 5;
}

.reel {
  aspect-ratio: 9 / 16;
}

.embed {
  position: absolute;
  top: -55px; /* Instagram header */
  left: -4px;
  width: calc(100% + 8px);
  height: calc(100% + 320px);
  max-width: none;
  pointer-events: none;
  opacity: 0;
  transition:
    opacity 0.9s ease,
    scale 1s theme('transitionTimingFunction.out');
}

/* Crops the black bars at the sides. */
.reel .embed {
  width: 145%;
  left: -22.5%;
}

.embed.ready {
  opacity: 1;
}

.group:hover .embed {
  scale: 1.03;
}
</style>
