<script setup lang="ts">
import { PreviewState } from 'wave-ui-kit'

defineProps<{ label: string }>()

/** The first column shows the variant name in place of a generic state label. */
const states = [
  { label: '', preview: undefined, disabled: false },
  { label: 'Hover', preview: PreviewState.Hover, disabled: false },
  { label: 'Pressed', preview: PreviewState.Pressed, disabled: false },
  { label: 'Disabled', preview: undefined, disabled: true },
]
</script>

<template>
  <div class="button-row">
    <div v-for="state in states" :key="state.label" class="example">
      <span>{{ state.label || label }}</span>
      <slot :preview="state.preview" :disabled="state.disabled" />
    </div>
  </div>
</template>

<style scoped>
.button-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-3) var(--space-2);
}

.example {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  align-content: end;
  gap: var(--space-1-5);
}

span {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
  line-height: var(--line-height-xs);
  text-align: center;
}
</style>
