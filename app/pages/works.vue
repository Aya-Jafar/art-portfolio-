<script setup lang="ts">
const { t } = useLang()

useHead({ title: () => `${t.value.works.allTitle} — ${t.value.name}` })
</script>

<template>
  <div class="all-works">
    <div class="container back-row">
      <NuxtLink to="/" class="back">
        <svg class="flip-rtl" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        {{ t.works.back }}
      </NuxtLink>
    </div>
    <WorksGrid all heading-level="h1" />
  </div>
</template>

<style scoped>
.back-row {
  padding-top: 40px;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--text-soft);
  text-decoration: none;
  font-size: 14px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transition: color 0.3s ease;
}

.back:hover {
  color: var(--gold);
}

.all-works :deep(.works) {
  padding-top: 48px;
}
</style>
