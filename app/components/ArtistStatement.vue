<template>
  <section id="statement" class="statement">
    <span class="rule" aria-hidden="true" />
    <p class="serif lead">
      My work is inspired by Post-Impressionist painting. I like to capture moments when
      people lean on each other, moments that show the harmony of love and coziness, like a
      mother hugging her children or someone resting their head on another's knee. Sometimes
      I paint the desire to escape or hide, behind flowers or within surrounding patterns.
    </p>
    <p class="body">
      I work in oil pastels, usually with bright, vivid colors. I want people to feel cozy and
      comforted when they look at my art. Some have told me they come back to my paintings when
      they're feeling down, and that the vibrant colors lift their mood. That means everything
      to me.
    </p>
  </section>
</template>

<style scoped>
.statement {
  max-width: 920px;
  margin: 0 auto;
  padding: 96px var(--gutter) 120px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: center;
}

.rule {
  width: 48px;
  height: 2px;
  background: var(--gold);
}

.lead {
  margin: 0;
  font-size: clamp(26px, 3vw, 36px);
  line-height: 1.45;
}

.body {
  margin: 0;
  max-width: 40rem;
  font-size: 17px;
  line-height: 1.75;
  color: #c9c1b1;
}
</style>
