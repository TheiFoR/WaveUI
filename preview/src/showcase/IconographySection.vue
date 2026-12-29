<script setup lang="ts">
import { iconNames, UiIconButton, UiPanel } from 'wave-ui-kit'

const emit = defineEmits<{ notify: [message: string] }>()
</script>

<template>
  <UiPanel title="Iconography" class="iconography-panel">
    <div class="icon-grid ui-scrollbar">
      <UiIconButton
        v-for="name in iconNames"
        :key="name"
        :icon="name"
        :label="name"
        variant="bare"
        @click="emit('notify', `Icon · ${name}`)"
      />
    </div>
  </UiPanel>
</template>

<style scoped>
.iconography-panel {
  display: flex;
  flex-direction: column;
}

/* Let the neighboring panels size the row. Only the icon list scrolls. */
.icon-grid {
  flex: 1 1 0;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--control-height-md), 1fr));
  place-items: center;
  align-content: start;
  overflow-y: auto;
}

.icon-grid button:focus-visible {
  outline-offset: calc(-1 * var(--space-0-5));
}

@media (max-width: 700px) {
  .icon-grid {
    flex: none;
    max-height: 50dvh;
  }
}
</style>
