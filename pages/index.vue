<template>
  <div ref="root">
    <HomeHero :subheading="data.heroSubheading" />

    <section class="wrap section">
      <p class="display display-lg" data-read>{{ withStats(data.statement) }}</p>
    </section>

    <YoutubeFeed />
    <InstagramFeed />
    <TikTokFeed :intro="withStats(data.tiktok)" />
    <SocialLinks />
  </div>
</template>

<script setup lang="ts">
import type { HomeData } from '@/types/home';

const data = await fetchData<HomeData>('home');
const root = useMotion();

usePageSeo({
  title: 'XEETECHCARE | Tech News, Reviews & Phone Comparisons',
  description: `Reviews and comparisons of phones, TVs, robot vacuums, smart glasses and more. ${compact(stats.youtubeSubscribers)} YouTube subscribers, ${compact(stats.youtubeViews)}+ views.`,
  path: '/',
});
</script>
