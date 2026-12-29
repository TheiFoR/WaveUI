<script setup lang="ts" generic="T extends string | number">
import type { RadioProps } from './types'

// Forward form attributes and listeners to the native input.
defineOptions({ inheritAttrs: false })
defineProps<RadioProps<T>>()

const selected = defineModel<T>()
</script>

<template>
  <label class="radio">
    <input
      class="radio-input"
      v-model="selected"
      v-bind="$attrs"
      type="radio"
      :value="value"
      :name="name"
    />
    {{ label }}
  </label>
</template>

<style scoped>
/* ---------- Clickable label ---------- */
.radio {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: var(--control-row-height);
  min-height: var(--control-row-height);
  font-size: var(--text-sm);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

/* ---------- Indicator and states ---------- */
.radio-input {
  appearance: none;
  flex-shrink: 0;
  margin: 0;
  width: var(--choice-size);
  height: var(--choice-size);
  border: var(--border-width-thin) solid var(--color-border-control);
  border-radius: var(--radius-full);
  background: transparent;
  cursor: inherit;
}

.radio-input:checked {
  border: var(--space-0-5) solid var(--color-ink);
  box-shadow: inset 0 0 0 var(--radio-dot-gap) var(--color-surface-raised);
  background: var(--color-ink);
}

.radio-input:focus-visible {
  outline: var(--focus-outline);
  outline-offset: var(--focus-outline-offset);
}
</style>
