<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-out"
    :class="{ '-translate-y-full': hidden && !open }"
  >
    <div
      class="absolute inset-0 border-b transition-colors duration-500"
      :class="
        scrolled && !open
          ? 'border-line bg-ground/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      "
    ></div>

    <nav
      class="wrap relative z-10 flex h-16 items-center justify-between md:h-20"
      aria-label="Main"
    >
      <NuxtLink to="/" class="display text-3xl leading-none" aria-label="XEETECHCARE home">
        XEE<span class="text-accent">TECH</span>CARE
      </NuxtLink>

      <ul class="hidden items-center gap-10 md:flex">
        <li v-for="link in links" :key="link.to">
          <NuxtLink :to="link.to" class="nav-link" exact-active-class="is-active">
            {{ link.label }}
          </NuxtLink>
        </li>
        <li>
          <a :href="`mailto:${site.email}`" class="nav-link text-accent">Contact</a>
        </li>
      </ul>

      <button
        type="button"
        class="relative -mr-2.5 h-11 w-11 md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <span class="bar" :class="open ? 'rotate-45' : '-translate-y-1'"></span>
        <span class="bar" :class="open ? '-rotate-45' : 'translate-y-1'"></span>
      </button>
    </nav>

    <Transition name="menu">
      <div
        v-if="open"
        id="mobile-menu"
        class="fixed inset-0 flex h-dvh flex-col justify-end bg-ground pb-10 md:hidden"
      >
        <ul class="wrap">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="display block py-2 text-[17vw]"
              exact-active-class="text-accent"
              @click="open = false"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
        <ul class="wrap mt-8 flex gap-2">
          <li v-for="social in socials" :key="social.name" class="-ml-2.5 mr-2.5">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener"
              :aria-label="social.name"
              class="grid h-11 w-11 place-items-center text-2xl"
            >
              <SiteIcon :name="social.icon" />
            </a>
          </li>
        </ul>
        <p class="wrap mt-5">
          <a :href="`mailto:${site.email}`" class="link inline-flex items-center gap-2 pb-1">
            <SiteIcon name="mail" /> {{ site.email }}
          </a>
        </p>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const links = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work with us' },
  { to: '/team', label: 'Team' },
];

const open = ref(false);
const scrolled = ref(false);
const hidden = ref(false);
let last = 0;

function onScroll() {
  const y = window.scrollY;
  scrolled.value = y > 24;
  if (Math.abs(y - last) > 6) {
    hidden.value = y > last && y > 200;
    last = y;
  }
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false;
}

watch(open, (value) => {
  document.documentElement.style.overflow = value ? 'hidden' : '';
});

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKey);
});

onBeforeUnmount(() => {
  document.documentElement.style.overflow = '';
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('keydown', onKey);
});
</script>

<style scoped>
.nav-link {
  position: relative;
  padding-block: 0.5rem;
  font-weight: 500;
}

.nav-link::after {
  content: '';
  position: absolute;
  inset: auto 0 0.25rem;
  height: 2px;
  background: theme('colors.accent');
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.45s theme('transitionTimingFunction.out');
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
  transform-origin: left;
}

.bar {
  position: absolute;
  left: 0.625rem;
  right: 0.625rem;
  top: calc(50% - 1px);
  height: 2px;
  background: theme('colors.ink');
  transition: transform 0.4s theme('transitionTimingFunction.out');
}

.menu-enter-active,
.menu-leave-active {
  transition: clip-path 0.55s cubic-bezier(0.7, 0, 0.2, 1);
  clip-path: inset(0);
}

.menu-enter-from,
.menu-leave-to {
  clip-path: inset(0 0 100% 0);
}
</style>
