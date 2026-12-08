<script setup lang="ts">
// Home page. The works grid shows only the first paintings here;
// "See all works" opens the /works page with the full collection.
const HOME_WORKS_COUNT = 12
</script>

<template>
  <div>
    <HeroRows />
    <AboutStrip />
    <WorksGrid :limit="HOME_WORKS_COUNT" />
    <ContactSection />
  </div>
</template>
