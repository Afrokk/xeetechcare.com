<template>
  <section ref="root" class="wrap pb-section" aria-labelledby="stats-heading">
    <h2 id="stats-heading" class="sr-only">The numbers</h2>
    <div class="total">
      <p class="total-number display text-accent">
        <span :data-count="stats.youtubeViews">{{
          stats.youtubeViews.toLocaleString('en-US')
        }}</span
        >+
      </p>
      <p class="lede mt-3">Total views on YouTube</p>
    </div>
    <dl class="mt-[clamp(3rem,6vw,6rem)] grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5">
      <div
        v-for="stat in list"
        :key="stat.label"
        class="flex flex-col-reverse justify-end border-t border-line pt-5 first:col-span-2 lg:first:col-span-1"
        data-reveal
      >
        <dt class="mt-2 flex items-start gap-2 leading-snug text-muted">
          <SiteIcon :name="stat.icon" class="mt-[0.15em] text-ink" /> {{ stat.label }}
        </dt>
        <dd class="display text-5xl xl:text-6xl">{{ compact(stat.value) }}+</dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
const list = [
  { icon: 'youtube', label: 'YouTube subscribers', value: stats.youtubeSubscribers },
  { icon: 'instagram', label: 'Instagram followers', value: stats.instagramFollowers },
  {
    icon: 'instagram',
    label: 'Average monthly views on Instagram',
    value: stats.instagramMonthlyViews,
  },
  { icon: 'tiktok', label: 'TikTok likes', value: stats.tiktokLikes },
  { icon: 'twitter', label: 'Twitter followers', value: stats.twitterFollowers },
] as const;

const root = useMotion();
</script>

<style scoped>
.total {
  container-type: inline-size;
}

.total-number {
  font-size: 21.3cqw;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
</style>
