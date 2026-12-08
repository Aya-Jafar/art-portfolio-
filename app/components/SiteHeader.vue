<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const { t, toggleLang } = useLang()
const { isLight, toggleTheme } = useTheme()

const links = [
  { id: 'about' as const },
  { id: 'works' as const },
  { id: 'contact' as const },
]

// The section currently in view; its menu link gets the gold underline.
const active = ref<string | null>(null)
// True once the page has scrolled a little; deepens the header's shadow.
const scrolled = ref(false)

let observer: IntersectionObserver | undefined
let topObserver: IntersectionObserver | undefined

// The menu links point to sections of the home page; from another page
// (such as All works) they first go back home, then to that section.
const route = useRoute()
const onHome = computed(() => route.path === '/')
const hrefFor = (id: string) => (onHome.value ? `#${id}` : `/#${id}`)

// Smooth glide to a section when a header link is clicked, using the
// browser's own smooth scrolling (the same method as the reference site).
// The section stops this far below the top of the window, clear of the header.
const HEADER_OFFSET = 70

const glideTo = (event: MouseEvent, id: string) => {
  event.preventDefault()
  if (!onHome.value) {
    navigateTo(id === 'top' ? '/' : `/#${id}`)
    return
  }
  const target = document.getElementById(id)
  if (!target) return
  const end = id === 'top' ? 0 : target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  window.scrollTo({ top: end, behavior: 'smooth' })
}
const onScroll = () => {
  scrolled.value = window.scrollY > 8
  if (!onHome.value) return
  // The last section can't scroll to the middle of the window, so light it up at the bottom.
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  if (atBottom) active.value = links[links.length - 1]!.id
}

// Watches the home page sections so the matching menu link lights up.
const observeSections = () => {
  observer?.disconnect()
  topObserver?.disconnect()
  if (!onHome.value) {
    // On the All works page, keep "Works" highlighted.
    active.value = route.path.startsWith('/works') ? 'works' : null
    return
  }
  active.value = null
  // A section counts as "in view" when it crosses the middle band of the window.
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const { id } of links) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
  // Clear the highlight when back up at the hero.
  const top = document.getElementById('top')
  if (top) {
    topObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) active.value = null
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    topObserver.observe(top)
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  observeSections()
})

// Re-watch the sections after moving between pages.
watch(
  () => route.path,
  async () => {
    await nextTick()
    observeSections()
  },
)

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
  topObserver?.disconnect()
})
</script>

<template>
  <header class="site-header" :class="{ scrolled }">
    <div class="header container">
      <a :href="onHome ? '#top' : '/'" class="brand" @click="glideTo($event, 'top')">
        <span class="serif brand-name">{{ t.name }}</span>
      </a>
      <nav aria-label="Main" class="nav">
        <a
          v-for="(link, i) in links"
          :key="link.id"
          :href="hrefFor(link.id)"
          :class="{ active: active === link.id }"
          :aria-current="active === link.id ? 'location' : undefined"
          :style="{ '--i': i }"
          @click="glideTo($event, link.id)"
        >{{ t.nav[link.id] }}</a>
        <div class="toggles">
          <button
            type="button"
            class="theme-switch"
            :aria-label="isLight ? t.themeToDark : t.themeToLight"
            :title="isLight ? t.themeToDark : t.themeToLight"
            :style="{ '--i': links.length }"
            @click="toggleTheme"
          >
            <!-- Moon in the light theme, sun in the dark theme -->
            <svg v-if="isLight" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" /></svg>
            <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <button
            type="button"
            class="lang-switch"
            :aria-label="t.switchLabel"
            :style="{ '--i': links.length + 1 }"
            @click="toggleLang"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z" /></svg>
            {{ t.switchTo }}
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* Stays at the top of the window while scrolling */
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(var(--veil-rgb), 0.82);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
  transition: box-shadow 0.4s ease, background 0.4s ease;
  animation: header-in 0.7s ease-out both;
}

.site-header.scrolled {
  background: rgba(var(--veil-rgb), 0.9);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}

@keyframes header-in {
  from { opacity: 0; transform: translateY(-100%); }
  to { opacity: 1; transform: translateY(0); }
}

.header {
  padding-top: 10px;
  padding-bottom: 10px;
  transition: padding 0.4s ease;
  display: flex;
  flex-wrap: wrap;
  gap: 16px 40px;
  align-items: center;
  justify-content: space-between;
}

.brand {
  color: var(--text);
  text-decoration: none;
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.brand-name {
  font-size: 30px;
  transition: font-size 0.4s ease;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.brand-ar {
  font-size: 20px;
  transition: font-size 0.4s ease, opacity 0.4s ease;
  color: var(--text-muted);
}

.nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 36px;
  font-size: 14px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.nav a {
  position: relative;
  color: var(--text);
  text-decoration: none;
  padding: 12px 0;
  transition: color 0.3s ease;
  /* Links drop in one after another when the page loads */
  animation: link-in 0.6s ease-out both;
  animation-delay: calc(0.25s + var(--i) * 0.08s);
}

/* Gold underline that slides in from the left */
.nav a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 6px;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.35s ease;
}

.nav a:hover,
.nav a.active {
  color: var(--gold);
}

.nav a:hover::after,
.nav a.active::after {
  transform: scaleX(1);
  transform-origin: left;
}

/* Theme and language buttons sit close together */
.toggles {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Light / dark theme switch */
.theme-switch {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--line);
  background: none;
  color: var(--text);
  cursor: pointer;
  transition: border-color 0.3s ease, color 0.3s ease;
  animation: link-in 0.6s ease-out both;
  animation-delay: calc(0.25s + var(--i) * 0.08s);
}

.theme-switch:hover {
  border-color: var(--gold);
  color: var(--gold);
}

.theme-switch svg {
  animation: icon-turn 0.5s ease;
}

@keyframes icon-turn {
  from { transform: rotate(-90deg) scale(0.6); opacity: 0; }
  to { transform: none; opacity: 1; }
}

/* English / Arabic switch */
.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--line);
  background: none;
  color: var(--text);
  font: inherit;
  font-size: 14px;
  letter-spacing: 0;
  text-transform: none;
  cursor: pointer;
  transition: border-color 0.3s ease, color 0.3s ease;
  animation: link-in 0.6s ease-out both;
  animation-delay: calc(0.25s + var(--i) * 0.08s);
}

.lang-switch:hover {
  border-color: var(--gold);
  color: var(--gold);
}

/* AR / EN label always in the Latin font */
.lang-switch {
  font-family: 'Jost', sans-serif;
  letter-spacing: 0.12em;
}

@keyframes link-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .site-header,
  .nav a {
    animation: none;
  }

  .theme-switch,
  .theme-switch svg,
  .nav a,
  .nav a::after,
  .site-header,
  .header,
  .brand-name,
  .brand-ar {
    transition: none;
  }
}
</style>
