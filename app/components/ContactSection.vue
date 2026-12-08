<script setup lang="ts">
import { artist, imageSrc } from '~/data/artworks'

const { t } = useLang()

// The painting that fills the letters of the name.
const nameFill = `url('${imageSrc('woman-in-red')}')`
</script>

<template>
  <section id="contact" class="contact">
    <div class="inner container">
      <p v-reveal class="serif painted" :style="{ backgroundImage: nameFill }" aria-hidden="true">{{ t.name }}</p>
      <h2 v-reveal="120" class="serif heading">{{ t.contact.heading }}</h2>
      <div v-reveal="240" class="links">
        <a :href="`mailto:${artist.email}`" dir="ltr">{{ artist.email }}</a>
        <a :href="`https://www.instagram.com/${artist.instagram}/`" target="_blank" rel="noopener">
          {{ t.contact.instagram }} · <span dir="ltr">@{{ artist.instagram }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  border-top: 1px solid var(--line);
}

.inner {
  padding-top: 96px;
  padding-bottom: 96px;
  display: flex;
  flex-wrap: wrap;
  gap: 40px 80px;
  justify-content: space-between;
  align-items: center;
}

/* The name filled with a painting that slowly drifts inside the letters */
.painted {
  flex: 1 1 100%;
  /* Extra room below so the painting also fills the tail of the "J";
     the negative margin keeps the spacing to the next line unchanged. */
  margin: 0 0 calc(8px - 0.2em);
  padding-bottom: 0.2em;
  font-weight: 500;
  font-size: clamp(64px, 10vw, 140px);
  line-height: 0.95;
  letter-spacing: -0.01em;
  color: transparent;
  background-size: cover;
  -webkit-background-clip: text;
  background-clip: text;
  animation: name-pan 18s ease-in-out infinite alternate;
}

/* Arabic letters rise higher, so give them more room at the top */
[dir='rtl'] .painted {
  line-height: 1.35;
  padding-top: 0.1em;
}

@keyframes name-pan {
  from { background-position: 0% 20%; }
  to { background-position: 100% 80%; }
}

.heading {
  margin: 0;
  flex: 1 1 420px;
  font-size: clamp(36px, 4.5vw, 56px);
  line-height: 1.1;
}

.links {
  flex: 0 1 360px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 19px;
}

.links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
</style>
