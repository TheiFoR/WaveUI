<script setup lang="ts">
import type { ToggleProps } from './types'

withDefaults(defineProps<ToggleProps>(), {
  label: 'Toggle',
})

const isOn = defineModel<boolean>({ default: false })
</script>

<template>
  <button
    type="button"
    class="switch"
    role="switch"
    :aria-checked="isOn"
    :aria-label="label"
    @click="isOn = !isOn"
  >
    <span class="switch-track">
      <span class="switch-thumb" />
    </span>
  </button>
</template>

<style scoped>
/* ---------- Hit area ---------- */
.switch {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  width: var(--switch-width);
  min-height: var(--control-row-height);
  padding: 0;
  border: 0;
  background: transparent;
  border-radius: var(--radius-full);
}

/* ---------- Track and thumb ---------- */
.switch-track {
  display: flex;
  width: 100%;
  height: var(--switch-height);
  padding: var(--space-0-5);
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-full);
  background: var(--color-border);
  transition: background-color var(--duration-normal), border-color var(--duration-normal);
}

.switch-thumb {
  height: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-full);
  background: var(--color-surface);
  box-shadow: var(--shadow-switch-thumb);
  transition: transform var(--duration-normal);
}

.switch[aria-checked='true'] .switch-track {
  background: var(--color-ink);
  border-color: var(--color-ink);
}

/* The round thumb leaves equal insets at both ends of the track. */
.switch[aria-checked='true'] .switch-thumb {
  transform: translateX(calc(var(--switch-width) - var(--switch-height)));
}
</style>
