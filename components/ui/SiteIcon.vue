<template>
  <svg
    v-if="name in brandIcons"
    class="icon"
    :viewBox="`0 0 ${brand[0]} ${brand[1]}`"
    fill="currentColor"
    aria-hidden="true"
  >
    <path :d="String(brand[4])" />
  </svg>
  <svg
    v-else
    class="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="lineIcons[name as keyof typeof lineIcons]" />
  </svg>
</template>

<script setup lang="ts">
import type { IconName } from '@/utils/icons';

const props = defineProps<{ name: IconName }>();
const brand = computed(() => brandIcons[props.name as keyof typeof brandIcons]);
</script>

<style scoped>
.icon {
  display: inline-block;
  width: 1.15em;
  height: 1em;
  flex-shrink: 0;
}
</style>
