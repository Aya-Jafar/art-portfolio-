<script setup lang="ts">
import { artworks } from '~/data/artworks'

// Index of the artwork open in the lightbox, or null when closed.
const openIndex = useLightbox()

// Tell the browser the page language, and flip the layout to right-to-left for Arabic.
const { lang, t } = useLang()
const { theme } = useTheme()
useHead({
  htmlAttrs: { lang, dir: () => (lang.value === 'ar' ? 'rtl' : 'ltr'), 'data-theme': theme },
  meta: [{ name: 'theme-color', content: () => (theme.value === 'light' ? '#f6f0e4' : '#000000') }],
  title: () => (lang.value === 'ar' ? `${t.value.name} — لوحات بالباستيل الزيتي` : `${t.value.name} — Oil Pastel Paintings`),
})
</script>

<template>
  <div>
    <SiteHeader />
    <main>
      <NuxtPage />
    </main>
    <SiteFooter />
    <ArtworkLightbox
      v-if="openIndex !== null"
      v-model:index="openIndex"
      :artworks="artworks"
      @close="openIndex = null"
    />
  </div>
</template>
