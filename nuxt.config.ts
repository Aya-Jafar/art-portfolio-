// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  // Client-side only: no server, no database. `npm run generate` outputs a static site.
  ssr: false,

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  // Create a ready-made file for each page, so static hosts can open /works directly.
  nitro: {
    prerender: {
      routes: ['/', '/works'],
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Aya Jaffar — Oil Pastel Paintings',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Oil pastel paintings by Aya Jaffar: families, closeness and the quiet wish to hide, inspired by Post-Impressionism.',
        },
        { name: 'theme-color', content: '#15130F' },
      ],
      link: [
        // The site's own tab icon (a gold "A"), so the browser doesn't show an old icon from another site
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=1' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png?v=1' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png?v=1' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@400;500&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
})
