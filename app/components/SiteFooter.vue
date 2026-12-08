<script setup lang="ts">
import { formatNumber } from '~/data/i18n'

const { t, lang } = useLang()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer container">© {{ formatNumber(year, lang) }} {{ t.name }}</footer>
</template>

<style scoped>
.footer {
  padding-top: 28px;
  padding-bottom: 40px;
  font-size: 13px;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}
</style>
