<script setup lang="ts">
/**
 * Small dark hint under its content. Appears on hover and keyboard focus.
 *
 * @example <UiTooltip text="Add to favorites"><UiIconButton icon="plus" label="Add" /></UiTooltip>
 */
import type { TooltipProps } from './types'

defineProps<TooltipProps>()
</script>

<template>
  <span class="tooltip-anchor" :class="{ 'is-visible': visible }">
    <slot />
    <span role="tooltip" class="tooltip">{{ text }}</span>
  </span>
</template>

<style scoped>
/* ---------- Placement ---------- */
.tooltip-anchor {
  position: relative;
  display: inline-flex;
  justify-content: center;
}

.tooltip {
  pointer-events: none;
  position: absolute;
  z-index: var(--z-tooltip);
  top: calc(100% + var(--space-2-5));
  left: 50%;
  transform: translate(-50%, calc(-1 * var(--tooltip-shift)));
  border-radius: var(--radius-xs);
  corner-shape: var(--radius-shape);
  padding: var(--space-2);
  white-space: nowrap;
  font-size: var(--text-xs);
  background: var(--color-ink-soft);
  color: var(--color-text-inverse);
  box-shadow: var(--shadow-lg);
  opacity: 0;
  transition:
    opacity var(--duration-fast),
    transform var(--duration-fast);
}

/* ---------- Arrow ---------- */
.tooltip::before {
  content: '';
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  border-inline: var(--space-1) solid transparent;
  border-bottom: var(--space-1) solid var(--color-ink-soft);
}

/* ---------- Visibility ---------- */
.tooltip-anchor:hover .tooltip,
.tooltip-anchor:focus-within .tooltip,
.is-visible .tooltip {
  opacity: 1;
  transform: translate(-50%, 0);
}
</style>
