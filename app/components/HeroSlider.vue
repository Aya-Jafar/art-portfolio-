<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { artworks as allArtworks, imageSrc } from '~/data/artworks'

// The slider shows the first 10 paintings in artworks.ts, in the same order,
// skipping any marked inSlider: false. Change MAX_SLIDES to show more or fewer.
const MAX_SLIDES = 10
const artworks = allArtworks.filter((art) => art.inSlider !== false).slice(0, MAX_SLIDES)
const SLIDE_MS = 5000

const index = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const total = artworks.length
const pad = (n: number) => String(n).padStart(2, '0')
const counter = computed(() => `${pad(index.value + 1)} / ${pad(total)}`)

const go = (to: number) => {
  index.value = (to + total) % total
}

const restart = () => {
  clearInterval(timer)
  timer = setInterval(() => {
    if (!paused.value) go(index.value + 1)
  }, SLIDE_MS)
}

// Manual navigation resets the timer so the new painting gets its full time.
const jump = (to: number) => {
  go(to)
  restart()
}

onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section
    id="top"
    class="hero"
    :class="{ paused }"
    :style="{ '--slide-ms': `${SLIDE_MS}ms` }"
    aria-roledescription="carousel"
    aria-label="Paintings"
  >
    <!-- Colour wash taken from the current painting -->
    <div class="wash" aria-hidden="true">
      <img
        v-for="(art, i) in artworks"
        :key="art.slug"
        class="glow"
        :class="{ on: i === index }"
        :src="imageSrc(art.slug)"
        alt=""
      >
      <div class="shade" />
    </div>

    <div class="layout container">
      <div class="intro">
        <p class="eyebrow">Oil pastel paintings</p>
        <h1 class="serif title">Tenderness,<br><em>in colour</em></h1>
        <div class="rule" />
        <p class="counter" aria-live="polite">{{ counter }}</p>
        <div class="controls">
          <button type="button" class="round" aria-label="Previous painting" @click="jump(index - 1)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" class="round" aria-label="Next painting" @click="jump(index + 1)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <button
            type="button"
            class="round plain"
            :aria-label="paused ? 'Play slideshow' : 'Pause slideshow'"
            @click="paused = !paused"
          >
            <svg v-if="paused" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
          </button>
          <a href="#works" class="cta">All works</a>
        </div>
      </div>

      <div class="stage">
        <div
          v-for="(art, i) in artworks"
          :key="art.slug"
          class="slide"
          :class="{ on: i === index }"
          :aria-hidden="i !== index"
        >
          <img :src="imageSrc(art.slug)" :alt="art.alt">
        </div>
      </div>
    </div>

    <div class="thumbs container">
      <button
        v-for="(art, i) in artworks"
        :key="art.slug"
        type="button"
        class="thumb"
        :class="{ on: i === index }"
        :aria-label="`Show ${art.title}`"
        :aria-current="i === index"
        @click="jump(i)"
      >
        <img :src="imageSrc(art.slug)" alt="" loading="lazy">
        <span class="bar" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 24px 0 56px;
}

/* Background colour wash: lightly blurred so the painting's colours read clearly */
.wash {
  position: absolute;
  inset: 0;
}

.glow {
  position: absolute;
  inset: -30px;
  width: calc(100% + 60px);
  height: calc(100% + 60px);
  object-fit: cover;
  filter: blur(12px) saturate(1.2);
  opacity: 0;
  transition: opacity 1.4s ease;
}

.glow.on {
  opacity: 0.7;
}

/* Keeps the text on the left readable and fades into the page below */
.shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(21, 19, 15, 0.88) 0%, rgba(21, 19, 15, 0.55) 38%, rgba(21, 19, 15, 0.15) 70%, rgba(21, 19, 15, 0.25) 100%),
    linear-gradient(to bottom, rgba(21, 19, 15, 0) 70%, var(--bg) 100%);
}

.layout {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 40px 64px;
  align-items: center;
}

.intro {
  flex: 1 1 320px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.eyebrow {
  font-size: 13px;
  letter-spacing: 0.24em;
}

.title {
  margin: 0;
  font-size: clamp(52px, 6vw, 88px);
  line-height: 0.95;
}

.title em {
  color: var(--gold);
}

.rule {
  height: 1px;
  background: var(--line);
  margin: 12px 0 0;
}

.counter {
  margin: 0;
  font-size: 14px;
  letter-spacing: 0.2em;
  color: var(--gold);
}

.controls {
  display: flex;
  gap: 10px;
  align-items: center;
}

.round {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  border: 1px solid #5a5244;
  background: rgba(21, 19, 15, 0.3);
  color: var(--text);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: border-color 0.2s, color 0.2s;
}

.round:hover {
  border-color: var(--gold);
  color: var(--gold);
}

.round.plain {
  border: 0;
  background: none;
  color: var(--text-muted);
}

.cta {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 26px;
  background: var(--gold);
  color: var(--bg);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  border-radius: 0;
}

.cta:hover {
  background: var(--gold-light);
  color: var(--bg);
}

.stage {
  flex: 1.6 1 520px;
  min-width: 0;
  position: relative;
  height: min(640px, 70vh);
  min-height: 380px;
}

.slide {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 1.2s ease;
  pointer-events: none;
}

.slide.on {
  opacity: 1;
}

.slide img {
  max-width: 100%;
  max-height: 100%;
  border: 10px solid var(--surface);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
}

.slide.on img {
  animation: settle 6s ease-out both;
}

@keyframes settle {
  from { transform: scale(1.05); }
  to { transform: scale(1); }
}

.thumbs {
  position: relative;
  margin-top: 40px;
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.thumb {
  flex: 0 0 auto;
  width: 76px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;
  opacity: 0.5;
  transition: opacity 0.3s;
}

.thumb:hover,
.thumb.on {
  opacity: 1;
}

.thumb img {
  width: 76px;
  height: 92px;
  object-fit: cover;
}

.bar {
  height: 2px;
  background: var(--line);
  position: relative;
  overflow: hidden;
}

.thumb.on .bar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gold);
  transform-origin: left;
  animation: fill var(--slide-ms) linear both;
}

@keyframes fill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.paused .thumb.on .bar::after,
.paused .slide.on img {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .slide,
  .glow {
    transition: none;
  }

  .slide.on img,
  .thumb.on .bar::after {
    animation: none;
  }
}
</style>
