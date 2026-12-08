<script setup lang="ts">
import { imageSrc } from '~/data/artworks'

const { t } = useLang()

// The five paintings behind the text, left to right.
const strip = [
  'the-red-sweater',
  'hidden-in-lilies',
  'at-the-piano',
  'profile-in-red-leaves',
  'sleeping-together',
]
</script>

<template>
  <section id="about" class="about" aria-labelledby="about-heading">
    <div class="strip" aria-hidden="true">
      <img v-for="slug in strip" :key="slug" :src="imageSrc(slug)" alt="" loading="lazy">
    </div>
    <div class="overlay">
      <div v-reveal class="text">
        <p id="about-heading" class="eyebrow">{{ t.about.eyebrow }}</p>
        <p class="serif lead">{{ t.about.lead1 }}</p>
        <p class="serif lead">{{ t.about.lead2 }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  overflow: hidden;
  margin: 120px 0;
}

.strip {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;
  height: 760px;
}

.strip img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(var(--veil-rgb), 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.text {
  max-width: 760px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
}

.eyebrow {
  font-size: 12px;
  letter-spacing: 0.24em;
  color: var(--gold);
}

.lead {
  margin: 0;
  font-size: clamp(24px, 2.6vw, 32px);
  line-height: 1.4;
}

/* Phones: three paintings, taller strip so the text fits */
@media (max-width: 640px) {
  .about {
    margin: 72px 0;
  }

  .strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    height: 620px;
  }

  .strip img:nth-child(n + 4) {
    display: none;
  }
}
</style>
