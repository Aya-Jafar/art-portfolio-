<script setup lang="ts">
import { imageSrc } from '~/data/artworks'

const { t } = useLang()

// The paintings in each moving row, left to right. Use slugs from artworks.ts.
const topRow = [
  'the-red-sweater',
  'hidden-in-lilies',
  'at-the-piano',
  'profile-in-red-leaves',
  'mother-in-a-pink-headscarf',
  'woman-with-a-guitar',
]
const bottomRow = [
  'girl-with-a-fox',
  'afternoon-rest',
  'two-singers',
  'among-the-water-lilies',
  'woman-in-red',
  'holding-on',
]

// Each row is listed twice so the scroll can loop without a gap.
const loop = (slugs: string[]) => [...slugs, ...slugs].map(imageSrc)
const rows = [
  { images: loop(topRow), direction: 'left' },
  { images: loop(bottomRow), direction: 'right' },
]
</script>

<template>
  <section id="top" class="hero">
    <div class="rows" aria-hidden="true">
      <div v-for="(row, r) in rows" :key="r" class="row">
        <div class="track" :class="row.direction">
          <img v-for="(src, i) in row.images" :key="i" :src="src" alt="" loading="eager">
        </div>
      </div>
    </div>

    <div class="overlay">
      <p class="eyebrow">{{ t.hero.eyebrow }} · {{ t.years }}</p>
      <h1 class="serif name">{{ t.hero.line1 }}<br><em>{{ t.hero.line2 }}</em></h1>
      <a href="#works" class="cta">{{ t.hero.cta }}</a>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  height: min(760px, 88vh);
  min-height: 560px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.rows {
  /* The moving rows always run left-to-right, even on the Arabic page */
  direction: ltr;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.row {
  overflow: hidden;
}

.track {
  display: flex;
  gap: 10px;
  width: max-content;
}

.track img {
  height: clamp(200px, 40vh, 330px);
  width: auto;
}

/* Slow, endless sideways movement; the two rows go opposite ways */
.track.left {
  animation: rows-scroll 70s linear infinite;
}

.track.right {
  animation: rows-scroll 80s linear infinite reverse;
}

@keyframes rows-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* Dark glow in the middle keeps the name readable */
.overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    rgba(var(--veil-rgb), 0.82) 0%,
    rgba(var(--veil-rgb), 0.55) 45%,
    rgba(var(--veil-rgb), 0.15) 100%
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  text-align: center;
  padding: 24px;
}

.eyebrow {
  font-size: 13px;
  letter-spacing: 0.24em;
  color: var(--text-soft);
}

.name {
  margin: 0;
  font-size: clamp(52px, 8vw, 112px);
  line-height: 0.95;
}

.name em {
  color: var(--gold);
}

/* Arabic letters need more space between the two lines */
[dir='rtl'] .name {
  line-height: 1.3;
}

.cta {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 28px;
  background: var(--gold);
  color: var(--on-gold);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.cta:hover {
  background: var(--gold-light);
  color: var(--on-gold);
}
</style>
