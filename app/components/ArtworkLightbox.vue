<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { imageSrc, type Artwork } from '~/data/artworks'

const props = defineProps<{ artworks: Artwork[] }>()
const index = defineModel<number>('index', { required: true })
const emit = defineEmits<{ close: [] }>()

const current = computed(() => props.artworks[index.value]!)
const { t, isArabic } = useLang()
const closeButton = ref<HTMLButtonElement | null>(null)

const step = (delta: number) => {
  const n = props.artworks.length
  index.value = (index.value + delta + n) % n
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') emit('close')
  // In Arabic the page reads right to left, so the arrow keys swap.
  else if (e.key === 'ArrowRight') step(isArabic.value ? -1 : 1)
  else if (e.key === 'ArrowLeft') step(isArabic.value ? 1 : -1)
}

onMounted(() => {
  document.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
  closeButton.value?.focus()
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="lightbox" role="dialog" aria-modal="true" :aria-label="current.title" @click.self="emit('close')">
    <button ref="closeButton" type="button" class="close" :aria-label="t.lightbox.close" @click="emit('close')">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
    <button type="button" class="nav prev" :aria-label="t.lightbox.prev" @click="step(-1)">
      <svg class="flip-rtl" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
    </button>
    <figure class="figure">
      <img :src="imageSrc(current.slug)" :alt="current.alt">
    </figure>
    <button type="button" class="nav next" :aria-label="t.lightbox.next" @click="step(1)">
      <svg class="flip-rtl" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
    </button>
  </div>
</template>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(10, 9, 7, 0.94);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 24px;
}

.figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-height: 100%;
  min-width: 0;
}

.figure img {
  max-height: calc(100vh - 96px);
  width: auto;
  object-fit: contain;
  border: 12px solid var(--surface);
}

button {
  background: none;
  border: 0;
  /* Always light: this view stays dark in both themes */
  color: #ede6d8;
  cursor: pointer;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  flex: none;
}

button:hover {
  color: var(--gold);
}

.close {
  position: absolute;
  top: 16px;
  right: 16px;
}

@media (max-width: 640px) {
  .nav {
    position: absolute;
    bottom: 16px;
  }

  .prev {
    left: 16px;
  }

  .next {
    right: 16px;
  }
}

/* Arabic reads right to left: mirror the button positions */
[dir='rtl'] .close {
  right: auto;
  left: 16px;
}

@media (max-width: 640px) {
  [dir='rtl'] .prev {
    left: auto;
    right: 16px;
  }

  [dir='rtl'] .next {
    right: auto;
    left: 16px;
  }
}
</style>
