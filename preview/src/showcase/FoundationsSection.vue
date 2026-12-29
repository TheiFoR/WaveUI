<script setup lang="ts">
import ColorsSection from './ColorsSection.vue'
import IconographySection from './IconographySection.vue'
import TokensSection from './TokensSection.vue'
import TypographySection from './TypographySection.vue'

const emit = defineEmits<{ notify: [message: string] }>()
</script>

<template>
  <div class="foundations-grid">
    <ColorsSection @notify="emit('notify', $event)" />
    <TypographySection />
    <IconographySection @notify="emit('notify', $event)" />
    <TokensSection />
  </div>
</template>

<style scoped>
.foundations-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr 0.75fr 1fr;
  gap: var(--space-4);
}

@media (max-width: 1240px) {
  .foundations-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .foundations-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
