<template>
  <section ref="root" class="wrap section text-center" aria-labelledby="tiktok-heading">
    <h2 id="tiktok-heading" class="display display-lg" data-split>
      New on
      <span class="text-accent">TikTok</span>
    </h2>
    <p class="lede mb-10 mt-5 md:mb-14" data-reveal>{{ intro }}</p>
    <div data-reveal>
      <!-- TikTok's embed has a different fixed height at each of these widths. -->
      <iframe
        class="mx-auto h-[390px] w-full max-w-[780px] rounded-lg bg-white min-[408px]:h-[454px] min-[446px]:h-[478px]"
        src="https://www.tiktok.com/embed/@xeetechcare0"
        title="Latest TikToks from @xeetechcare0"
        loading="lazy"
        allow="encrypted-media; fullscreen"
      ></iframe>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ intro: string }>();

const root = useMotion();
</script>
