<template>
  <section ref="root" class="gallery" aria-labelledby="instagram-heading">
    <div ref="stage" class="stage">
      <div class="wrap">
        <h2 id="instagram-heading" class="display display-lg lg:whitespace-nowrap" data-split>
          Popular on
          <span class="text-accent">Instagram</span>
        </h2>
        <p class="lede mt-4 md:mt-5">{{ withStats(data.intro) }}</p>
      </div>
      <div class="scroller mt-8 md:mt-10">
        <ul ref="track" class="track">
          <li v-for="post in data.posts" :key="post.path" class="shrink-0">
            <InstagramCard :post="post" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { InstagramData } from '@/types/instagram';
import { gsap } from 'gsap';

const data = await fetchData<InstagramData>('instagram');
const stage = ref<HTMLElement | null>(null);
const track = ref<HTMLElement | null>(null);

// On desktop, scrolling moves the posts sideways.
const root = useMotion(({ root: section, desktop }) => {
  const row = track.value;
  if (!desktop || !row) return;
  section.classList.add('sideways');
  const distance = () => Math.max(0, row.scrollWidth - document.documentElement.clientWidth);
  const size = () => section.style.setProperty('--travel', `${distance()}px`);
  size();
  gsap.to(row, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${distance()}`,
      scrub: 0.6,
      invalidateOnRefresh: true,
      onRefreshInit: size,
    },
  });
});
</script>

<style scoped>
.gallery {
  --card-height: clamp(20rem, 108vw, 27rem);
  padding-block: clamp(3rem, 6vw, 6rem);
}

.scroller {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: theme('spacing.gutter');
  scrollbar-width: none;
}

.track {
  display: flex;
  gap: clamp(1rem, 2.2vw, 2.25rem);
  width: max-content;
  padding-inline: max(theme('spacing.gutter'), calc((100vw - 1760px) / 2 + 4rem));
}

.track > li {
  scroll-snap-align: start;
  width: min-content;
}

@media (min-width: 1024px) {
  .gallery {
    --card-height: clamp(12.5rem, min(54svh, 100svh - 9.3vw - 21rem), 40rem);
  }

  .gallery.sideways {
    height: calc(100svh + var(--travel, 0px));
    padding-block: 0;
  }

  .sideways .stage {
    position: sticky;
    top: 0;
    display: flex;
    height: 100svh;
    flex-direction: column;
    justify-content: center;
    overflow: clip;
    padding-top: 4rem;
  }

  .sideways .scroller {
    overflow: visible;
  }
}
</style>
