<script setup lang="ts">
import UiIcon from '../icons/UiIcon.vue'

import type { ToggleProps } from './types'

// Forward form attributes and listeners to the native input.
defineOptions({ inheritAttrs: false })
defineProps<ToggleProps>()

const checked = defineModel<boolean>({ default: false })

/** A partial selection becomes a regular checkbox on the first change. */
const indeterminate = defineModel<boolean>('indeterminate', { default: false })
</script>

<template>
  <label class="checkbox">
    <input
      class="checkbox-input"
      v-model="checked"
      v-bind="$attrs"
      type="checkbox"
      :indeterminate="indeterminate"
      @change="indeterminate = false"
    />
    <span class="checkbox-box">
      <UiIcon v-if="indeterminate" name="square" size="var(--space-2-5)" filled />
      <UiIcon v-else-if="checked" name="check" size="var(--icon-size-md)" />
    </span>
    {{ label }}
  </label>
</template>

<style scoped>
/* ---------- Clickable label ---------- */
.checkbox {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--control-row-height);
  min-width: var(--control-row-height);
  font-size: var(--text-sm);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

/* Keep the native input over the visible box for clicks and keyboard focus. */
.checkbox-input,
.checkbox-box {
  width: var(--choice-size);
  height: var(--choice-size);
}

.checkbox-input {
  position: absolute;
  inset-inline-start: 0;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}

/* ---------- Indicator and states ---------- */
.checkbox-box {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: var(--border-width-thin) solid var(--color-border-strong);
  border-radius: var(--radius-xs);
  corner-shape: var(--radius-shape);
}

.checkbox-input:is(:checked, :indeterminate) + .checkbox-box {
  background: var(--color-ink);
  border-color: var(--color-ink);
  color: var(--color-text-inverse);
}

.checkbox-input:focus-visible + .checkbox-box {
  outline: var(--focus-outline);
  outline-offset: var(--focus-outline-offset);
}
</style>
