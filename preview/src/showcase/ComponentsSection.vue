<script setup lang="ts">
import type { ToastType } from 'wave-ui-kit'

import ButtonsSection from './ButtonsSection.vue'
import FeedbackSection from './FeedbackSection.vue'
import IconsSection from './IconsSection.vue'
import InputsSection from './InputsSection.vue'
import LayoutSection from './LayoutSection.vue'
import OverlaysSection from './OverlaysSection.vue'
import SelectSection from './SelectSection.vue'
import TagsSection from './TagsSection.vue'
import TogglesSection from './TogglesSection.vue'

const emit = defineEmits<{
  notify: [title: string, type?: ToastType, description?: string]
}>()

function notify(title: string, type?: ToastType, description?: string): void {
  emit('notify', title, type, description)
}
</script>

<template>
  <div class="components-grid">
    <ButtonsSection @notify="notify" />
    <InputsSection />
    <SelectSection />
    <IconsSection />
    <TogglesSection />
    <FeedbackSection />
    <OverlaysSection @notify="notify" />
    <TagsSection />
    <LayoutSection />
  </div>
</template>

<style scoped>
.components-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
}

@media (min-width: 701px) {
  .components-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  #buttons {
    grid-column: 1 / -1;
  }

  /* Stack two compact examples alongside each taller panel. */
  #inputs,
  #overlays {
    grid-row: span 2;
  }
}

@media (min-width: 1241px) {
  .components-grid {
    grid-template-columns: minmax(496px, 1.15fr) repeat(2, minmax(0, 1fr));
  }

  #buttons {
    grid-column: auto;
    grid-row: span 2;
  }
}

@media (min-width: 1241px) and (pointer: coarse) {
  .components-grid {
    grid-template-columns: minmax(580px, 1.25fr) repeat(2, minmax(0, 1fr));
  }
}
</style>
