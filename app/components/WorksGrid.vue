<script setup lang="ts">
import { computed } from 'vue'
import { artworks, imageSrc } from '~/data/artworks'
import { moreLabel, paintingsLabel } from '~/data/i18n'

const props = withDefaults(
  defineProps<{
    // How many paintings to show; leave out to show them all.
    limit?: number
    // Show the "All works" heading instead of "Works".
    all?: boolean
    headingLevel?: 'h1' | 'h2'
  }>(),
  { limit: undefined, all: false, headingLevel: 'h2' },
)

const { t, lang } = useLang()

const shown = computed(() => (props.limit ? artworks.slice(0, props.limit) : artworks))
const hasMore = computed(() => shown.value.length < artworks.length)

// Clicking a painting opens it full screen (index in artworks.ts).
const openIndex = useLightbox()
</script>

<template>
  <section id="works" class="works container">
    <div v-reveal class="head">
      <component :is="headingLevel" class="serif heading">{{ all ? t.works.allTitle : t.works.title }}</component>
      <p class="eyebrow">{{ t.works.medium }} · {{ t.years }} · {{ paintingsLabel(artworks.length, lang) }}</p>
    </div>
    <ul class="grid">
      <li v-for="(art, i) in shown" :key="art.slug" v-reveal="(i % 3) * 120">
        <button type="button" class="tile" :aria-label="`${t.works.view}: ${art.title}`" @click="openIndex = i">
          <img :src="imageSrc(art.slug)" :alt="art.alt" :width="art.w" :height="art.h" loading="lazy">
        </button>
      </li>
    </ul>
    <div v-if="hasMore" v-reveal class="more">
      <NuxtLink to="/works" class="more-btn">
        {{ t.works.seeAll }}
        <svg class="flip-rtl" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </NuxtLink>
      <p class="more-note">{{ moreLabel(artworks.length - shown.length, lang) }}</p>
    </div>
  </section>
</template>

<style scoped>
.works {
  padding-top: 120px;
  padding-bottom: 80px;
}

.head {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 40px;
  align-items: baseline;
  justify-content: space-between;
  /* border-bottom: 1px solid var(--line); */
  padding-bottom: 24px;
  margin-bottom: 56px;
}

.heading {
  margin: 0;
  font-size: clamp(40px, 5vw, 60px);
}

/* Waterfall (masonry) layout: each painting keeps its own proportions */
.grid {
  list-style: none;
  margin: 0;
  padding: 0;
  columns: 3 300px;
  column-gap: 8px;
}

.grid li {
  break-inside: avoid;
  margin-bottom: 8px;
}

.tile {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
  overflow: hidden;
}

.tile img {
  width: 100%;
  height: auto;
  transition: transform 0.5s ease;
}

.tile:hover img {
  transform: scale(1.03);
}

.more {
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.more-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 32px;
  border: 1px solid var(--gold);
  color: var(--gold);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: background 0.3s ease, color 0.3s ease;
}

.more-btn svg {
  transition: transform 0.3s ease;
}

.more-btn:hover {
  background: var(--gold);
  color: var(--on-gold);
}

.more-btn:hover svg {
  transform: translateX(4px);
}

[dir='rtl'] .more-btn:hover svg {
  transform: scaleX(-1) translateX(4px);
}

.more-note {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}
</style>
