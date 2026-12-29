<script setup lang="ts">
/**
 * v-model is a number from 0 to 1. Use @change to handle the committed value.
 *
 * @example <UiSlider v-model="opacity" label="Opacity" />
 */
import type { SliderProps } from './types'

// Apply native attributes before the fixed range so callers cannot override it.
defineOptions({ inheritAttrs: false })

withDefaults(defineProps<SliderProps>(), {
  label: 'Value',
})

const model = defineModel<number>({ default: 0.13 })
</script>

<template>
  <input
    v-model.number="model"
    class="slider"
    :disabled="disabled"
    :aria-label="label"
    v-bind="$attrs"
    type="range"
    min="0"
    max="1"
    step="any"
  />
</template>

<style scoped>
/* ---------- Interaction area ---------- */
.slider {
  appearance: none;
  display: block;
  width: 100%;
  height: var(--control-row-height);
  padding: 0;
  margin: 0;
  background: transparent;
  cursor: pointer;
}

/* ---------- Chrome, Edge and Safari ---------- */
/* Both colors meet at the thumb. A value of 0.13 fills 13% of the track. */
.slider::-webkit-slider-runnable-track {
  height: var(--slider-track-height);
  border-radius: var(--radius-xs);
  corner-shape: var(--radius-shape);
  background: linear-gradient(
    to right,
    var(--color-ink-soft) calc(v-bind(model) * 100%),
    var(--color-border) 0
  );
}

.slider::-webkit-slider-thumb {
  appearance: none;
  width: var(--slider-thumb-size);
  height: var(--slider-thumb-size);
  /* WebKit aligns the top edges of the thumb and track. Center them instead. */
  margin-top: calc((var(--slider-track-height) - var(--slider-thumb-size)) / 2);
  background: var(--color-ink);
  border-radius: var(--radius-full);
}

/* ---------- Firefox ---------- */
/* Firefox exposes the filled part of the track separately. */
.slider::-moz-range-track {
  height: var(--slider-track-height);
  background: var(--color-border);
}

.slider::-moz-range-progress {
  height: var(--slider-track-height);
  background: var(--color-ink-soft);
}

.slider::-moz-range-thumb {
  width: var(--slider-thumb-size);
  height: var(--slider-thumb-size);
  border: 0;
  background: var(--color-ink);
  border-radius: var(--radius-full);
}

/* ---------- States ---------- */
.slider:disabled {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
}

.slider:focus-visible {
  outline: var(--focus-outline);
  outline-offset: var(--focus-outline-offset);
  border-radius: var(--radius-xs);
  corner-shape: var(--radius-shape);
}
</style>
