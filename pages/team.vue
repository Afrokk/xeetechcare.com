<template>
  <div ref="root" class="wrap pb-section pt-28 md:pt-32">
    <h1 class="display display-xl" data-split>The <span class="text-accent">team</span></h1>

    <ul class="mt-[clamp(2rem,3.5vw,4rem)] border-b border-line">
      <li v-for="member in data.team" :id="member.id" :key="member.id" class="member">
        <div class="portrait" data-portrait>
          <NuxtImg
            :src="member.image"
            :alt="member.name"
            width="480"
            height="480"
            format="webp"
            class="portrait-image"
          />
        </div>
        <h2 class="name display" data-split>{{ member.name }}</h2>
        <ul class="links" data-links>
          <li v-for="link in member.links" :key="link.label">
            <a
              :href="link.url"
              :target="link.url.startsWith('http') ? '_blank' : undefined"
              rel="noopener"
              :aria-label="`${member.name} on ${link.label}`"
              class="link inline-flex items-center gap-2 pb-0.5"
            >
              <SiteIcon :name="link.icon" /> {{ link.label }}
            </a>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { TeamData } from '@/types/team';
import { gsap } from 'gsap';

const data = await fetchData<TeamData>('team');

usePageSeo({
  title: 'The Team | XEETECHCARE',
  description:
    'Meet Zaryab Khan and Afrokk Khan, the team behind the tech YouTube channel XEETECHCARE.',
  path: '/team',
  schema: data.team.map((member) => ({
    '@type': 'Person',
    '@id': `${site.url}/team#${member.id}`,
    name: member.name,
    image: `${site.url}${member.image}`,
    worksFor: { '@id': `${site.url}/#organization` },
    sameAs: member.links.map((link) => link.url).filter((url) => url.startsWith('http')),
  })),
});

const root = useMotion(({ root: page }) => {
  gsap.from(gsap.utils.toArray('[data-portrait]', page), {
    scale: 0,
    rotation: -25,
    duration: 1.3,
    ease: 'expo.out',
    stagger: 0.12,
    delay: 0.25,
  });
  gsap.from(gsap.utils.toArray('[data-links] > li', page), {
    opacity: 0,
    y: 16,
    duration: 0.9,
    ease: 'expo.out',
    stagger: 0.06,
    delay: 0.6,
  });
});
</script>

<style scoped>
.member {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 1.25rem clamp(1.25rem, 3.5vw, 3.5rem);
  border-top: 1px solid theme('colors.line');
  padding-block: clamp(1.75rem, 2.4vw, 2.5rem);
}

.portrait {
  width: clamp(5.5rem, 12vw, 11rem);
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 50%;
}

/* Crops the empty margin around the photos. */
.portrait-image {
  width: 100%;
  height: auto;
  transform: scale(1.11);
  transition: transform 0.8s theme('transitionTimingFunction.out');
}

.member:hover .portrait-image {
  transform: scale(1.2);
}

.name {
  font-size: clamp(2.5rem, 7vw, 6.5rem);
}

.links {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  gap: 0.5rem 1.5rem;
}

@media (min-width: 768px) {
  .links {
    grid-column: 2;
    align-self: start;
  }

  .portrait {
    grid-row: span 2;
  }

  .name {
    align-self: end;
  }
}
</style>
