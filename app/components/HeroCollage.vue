<script setup lang="ts">
import { artist, heroTiles, imageSrc } from '~/data/artworks'
</script>

<template>
  <section id="top" class="hero">
    <div class="mosaic" aria-hidden="true">
      <div
        v-for="tile in heroTiles"
        :key="tile.slug"
        class="tile"
        :style="{ gridColumn: `span ${tile.span}` }"
      >
        <img
          :src="imageSrc(tile.slug)"
          alt=""
          :style="{ objectPosition: tile.focus ?? 'center' }"
        >
      </div>
    </div>

    <div class="card">
      <p class="eyebrow">Oil pastel paintings</p>
      <h1 class="serif name">{{ artist.name }}</h1>
      <p class="serif tagline">Tenderness, in colour</p>
      <div class="actions">
        <a href="#works" class="btn btn-gold">See the works</a>
        <a href="#contact" class="btn btn-outline">Contact</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
}

.mosaic {
  height: min(900px, 88vh);
  min-height: 620px;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 3px;
  background: var(--bg);
}

.tile {
  overflow: hidden;
}

.tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s ease;
}

.tile:hover img {
  transform: scale(1.04);
}

.card {
  position: absolute;
  left: 5%;
  top: 44%;
  width: min(560px, 90%);
  background: rgba(14, 12, 10, 0.86);
  padding: 48px 52px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
}

.eyebrow {
  font-size: 13px;
  letter-spacing: 0.24em;
}

.name {
  margin: 0;
  font-size: clamp(48px, 5.5vw, 76px);
  line-height: 0.95;
  letter-spacing: 0.01em;
}

.tagline {
  margin: 0;
  font-style: italic;
  font-size: clamp(24px, 2.4vw, 32px);
  color: var(--gold);
  letter-spacing: 0.04em;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

.btn {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 28px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: background 0.2s ease, color 0.2s ease;
}

.btn-gold {
  background: var(--gold);
  color: var(--bg);
}

.btn-gold:hover {
  background: var(--gold-light);
  color: var(--bg);
}

.btn-outline {
  border: 1px solid var(--text);
  color: var(--text);
}

.btn-outline:hover {
  background: var(--text);
  color: var(--bg);
}

@media (prefers-reduced-motion: reduce) {
  .tile img {
    transition: none;
  }
}

/* Phones: two columns of tiles, with the card below them */
@media (max-width: 760px) {
  .mosaic {
    height: auto;
    min-height: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(3, 220px);
  }

  .tile {
    grid-column: auto !important;
  }

  .card {
    position: relative;
    left: auto;
    top: auto;
    width: auto;
    margin: -60px 16px 0;
    padding: 32px 28px;
  }
}
</style>
