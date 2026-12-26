<template>
  <NuxtLayout>
    <section class="wrap flex min-h-svh flex-col justify-end pb-16 pt-28">
      <h1>
        <KineticText
          v-if="missing"
          class="text-accent"
          label="404, page not found"
          :lines="[{ text: '404', size: 52, width: 100 }]"
          :strength="50"
        />
        <span v-else class="display display-xl">Something broke</span>
      </h1>
      <div class="mt-8 flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
        <p class="lede">
          {{
            missing
              ? "The page you're looking for doesn't exist. :("
              : 'Try again in a moment, or head back to the homepage.'
          }}
        </p>
        <a href="/" class="link self-start pb-1 font-medium" @click.prevent="home">
          Return to homepage
        </a>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();
const missing = computed(() => props.error.statusCode === 404);
const home = () => clearError({ redirect: '/' });

useHead({
  title: () => (missing.value ? 'Page not found | XEETECHCARE' : 'Error | XEETECHCARE'),
  meta: [{ name: 'robots', content: 'noindex' }],
});
</script>
