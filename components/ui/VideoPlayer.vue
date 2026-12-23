<template>
  <div class="relative aspect-video overflow-hidden bg-panel">
    <iframe
      v-if="playing"
      class="absolute inset-0 h-full w-full"
      :src="`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`"
      :title="title"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    ></iframe>
    <button
      v-else
      type="button"
      class="group absolute inset-0 h-full w-full"
      :aria-label="`Play video: ${title}`"
      @click="playing = true"
    >
      <img
        :src="`https://i.ytimg.com/vi/${id}/${thumbnail}.jpg`"
        alt=""
        width="1280"
        height="720"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
        @error="thumbnail = 'hqdefault'"
      />
      <span
        class="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ground transition-transform duration-500 ease-out group-hover:scale-125 md:bottom-6 md:left-6 md:h-20 md:w-20"
      >
        <svg viewBox="0 0 24 24" class="ml-[8%] h-[40%] w-[40%]" fill="currentColor">
          <path d="M5 3.5v17l15-8.5z" />
        </svg>
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ id: string; title: string }>();

const playing = ref(false);
const thumbnail = ref('maxresdefault');
</script>
