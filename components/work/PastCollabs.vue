<template>
  <section ref="root" class="section wrap" aria-labelledby="collabs-heading">
    <h2 id="collabs-heading" class="display display-lg pb-12 md:pb-20" data-split>
      Past <span class="text-accent">collaborations</span>
    </h2>

    <ol class="stack">
      <li v-for="collab in collabs" :key="collab.videoId" class="slot">
        <article class="card">
          <div class="card-media">
            <VideoPlayer :id="collab.videoId" :title="collab.videoTitle" />
          </div>
          <div class="card-text">
            <div>
              <h3 class="display display-md">{{ collab.name }}</h3>
              <ul class="facts">
                <li><SiteIcon name="video" class="fact-icon" /> {{ collab.type }}</li>
                <li>
                  <SiteIcon name="calendar" class="fact-icon" /> {{ month(collab.published) }}
                </li>
              </ul>
            </div>
            <div class="space-y-3 leading-relaxed">
              <p v-html="collab.description"></p>
              <p v-if="collab.subDescription" v-html="collab.subDescription"></p>
            </div>
            <div class="result">
              <p class="flex items-center gap-3">
                <SiteIcon name="eye" class="text-[2.25em] text-accent" />
                <span>
                  <span class="display block text-[clamp(2.75rem,3.9vw,4.25rem)]">
                    {{ collab.views }}
                  </span>
                  <span class="text-muted">views</span>
                </span>
              </p>
              <a
                :href="`https://www.youtube.com/watch?v=${collab.videoId}`"
                target="_blank"
                rel="noopener"
                class="watch"
                :aria-label="`Watch the ${collab.name} video on YouTube`"
              >
                <SiteIcon name="youtube" class="text-[1.35em]" /> Watch
                <SiteIcon name="arrow" class="watch-arrow" />
              </a>
            </div>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import type { Collab } from '@/types/collab';
import { gsap } from 'gsap';

defineProps<{ collabs: Collab[] }>();

const month = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

// Each card shrinks back as the next one slides over it.
const root = useMotion(({ root: section, desktop }) => {
  if (!desktop) return;
  const slots = gsap.utils.toArray<HTMLElement>('.slot', section);
  slots.slice(0, -1).forEach((slot, index) => {
    gsap.fromTo(
      slot.querySelector('.card'),
      { scale: 1, filter: 'brightness(1)' },
      {
        scale: 0.93,
        filter: 'brightness(0.5)',
        ease: 'none',
        scrollTrigger: {
          trigger: slots[index + 1],
          start: 'top bottom',
          end: 'top 15%',
          scrub: true,
        },
      },
    );
  });
});
</script>

<style scoped>
.slot + .slot {
  margin-top: clamp(1.25rem, 2vw, 2rem);
}

.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid theme('colors.line');
  border-radius: 0.75rem;
  background: theme('colors.panel');
  transform-origin: 50% 0;
}

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.25rem;
  margin-top: 0.875rem;
  color: theme('colors.muted');
}

.facts li {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.fact-icon {
  font-size: 1.2em;
  color: theme('colors.accent');
}

.result {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-top: 1px solid theme('colors.line');
  padding-top: clamp(1rem, 1.4vw, 1.5rem);
}

.watch {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid theme('colors.line');
  border-radius: 99px;
  padding: 0.7em 1.1em;
  font-weight: 500;
  transition:
    background 0.35s ease,
    border-color 0.35s ease,
    color 0.35s ease;
}

.watch:hover {
  border-color: theme('colors.accent');
  background: theme('colors.accent');
  color: theme('colors.ground');
}

.watch-arrow {
  transition: transform 0.45s theme('transitionTimingFunction.out');
}

.watch:hover .watch-arrow {
  transform: translate(0.15em, -0.15em);
}

.card-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  padding: clamp(1.25rem, 2.6vw, 2.75rem);
}

@media (min-width: 1024px) {
  .slot {
    position: sticky;
    top: max(5.5rem, calc(50svh - 17vw));
  }

  .card {
    flex-direction: row;
  }

  .card-text {
    gap: 1rem;
    padding: clamp(1.25rem, 1.9vw, 2.5rem);
    font-size: clamp(0.875rem, 1.05vw, 1.0625rem);
  }

  .card-media > :deep(*) {
    width: 100%;
  }

  .card-media {
    display: flex;
    align-items: center;
    width: 62%;
    flex-shrink: 0;
  }
}

@media (min-width: 1280px) {
  .card-media > :deep(*) {
    height: 100%;
    min-height: calc(62cqw * 9 / 16);
    aspect-ratio: auto;
  }

  .slot {
    container-type: inline-size;
  }
}
</style>
