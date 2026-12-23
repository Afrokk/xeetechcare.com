// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/content', '@nuxt/image'],
  css: ['~/assets/css/main.css'],
  tailwindcss: { cssPath: false },

  nitro: {
    prerender: {
      routes: ['/', '/work', '/team'],
      crawlLinks: true,
    },
  },
  routeRules: {
    '/links': { redirect: { to: '/', statusCode: 301 } },
  },
  build: {
    transpile: ['vue-countup-v3'],
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'XEETECHCARE',
      meta: [
        {
          name: 'keywords',
          content: 'xeetechcare, xee, tech, xtc, youtube, tech news, reviews',
        },
        {
          property: 'og:image',
          content: 'https://xeetechcare.com/ogImage.jpg',
        },
        { name: 'theme-color', content: '#111215' },
        { name: 'color-scheme', content: 'dark' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'preconnect', href: 'https://i.ytimg.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap',
        },
      ],
      script: [
        {
          src: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js',
          crossorigin: 'anonymous',
        },
        {
          src: 'https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.dots.min.js',
          crossorigin: 'anonymous',
        },
        {
          src: 'https://platform.twitter.com/widgets.js',
          async: true,
        },
      ],
    },
  },

  compatibilityDate: '2025-07-19',
});
