<template>
  <div ref="root">
    <WorkHero :description="data.mainDescription" :sub-description="data.subDescription" />

    <ChannelStats />

    <section aria-labelledby="brands-heading">
      <h2 id="brands-heading" class="wrap display display-md pb-10" data-split>
        Brands we've worked with
      </h2>
      <BrandMarquee :brands="data.brands" />
    </section>

    <PastCollabs :collabs="collabs" />
  </div>
</template>

<script setup lang="ts">
import type { WorkData } from '@/types/work';
import type { CollabsData } from '@/types/collab';

const data = await fetchData<WorkData>('work');
const { collabs } = await fetchData<CollabsData>('past-collabs');
const root = useMotion();

usePageSeo({
  title: 'Work With Us | XEETECHCARE Brand Partnerships',
  description: `Partner with XEETECHCARE: ${compact(stats.youtubeSubscribers)} YouTube subscribers and ${compact(stats.youtubeViews)}+ views. See past collaborations with TCL, Urevo, Lymow, Anker, Oppo and Baseus.`,
  path: '/work',
  image: '/og-work.jpg',
  imageAlt: 'Work with XEETECHCARE',
  schema: [
    {
      '@type': 'ItemList',
      name: 'Past brand collaborations',
      itemListElement: collabs.map((collab, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'VideoObject',
          name: collab.videoTitle,
          description: `${collab.type} with ${collab.name}. ${stripTags(collab.description)}`,
          thumbnailUrl: `https://i.ytimg.com/vi/${collab.videoId}/maxresdefault.jpg`,
          uploadDate: collab.published,
          url: `https://www.youtube.com/watch?v=${collab.videoId}`,
          embedUrl: `https://www.youtube.com/embed/${collab.videoId}`,
          sponsor: { '@type': 'Organization', name: collab.name },
          publisher: { '@id': `${site.url}/#organization` },
        },
      })),
    },
  ],
});
</script>
