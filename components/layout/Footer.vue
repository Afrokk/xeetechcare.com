<template>
  <footer class="overflow-clip bg-accent text-ground">
    <div class="wrap pb-8 pt-[clamp(4rem,9vw,9rem)]">
      <p class="max-w-2xl text-2xl font-medium leading-tight md:text-4xl">
        Wondering how XEETECHCARE can help maximize your brand's marketing campaigns? Reach out.
      </p>

      <a
        :href="`mailto:${site.email}`"
        class="mt-[clamp(2.5rem,6vw,6rem)] block focus-visible:outline-ground"
      >
        <KineticText
          :label="site.email"
          :lines="[{ text: site.email, size: 6.45, width: 72 }]"
          :small-lines="[
            { text: 'xeetechcare', size: 15.89, width: 75 },
            { text: '@delkatalents.com', size: 10.6, width: 72 },
          ]"
        />
      </a>

      <div
        class="mt-[clamp(3rem,7vw,7rem)] flex flex-col justify-between gap-6 border-t border-ground/25 pt-6 font-medium md:flex-row md:items-center"
      >
        <ul class="flex flex-wrap gap-x-7 gap-y-2">
          <li v-for="social in socials" :key="social.name">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener"
              class="link inline-flex items-center gap-2 pb-0.5"
            >
              <SiteIcon :name="social.icon" /> {{ social.name }}
            </a>
          </li>
        </ul>
        <p>© 2013-{{ year }} XEETECHCARE. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>
