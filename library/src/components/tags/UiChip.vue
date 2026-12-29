<script setup lang="ts">
/**
 * Small rounded tag, e.g. a category or a search filter. Can show an icon
 * and a remove button.
 *
 * @example <UiChip removable remove-label="Remove Pop" @remove="removeTag">Pop</UiChip>
 */
import UiIcon from '../icons/UiIcon.vue'

import type { IconName } from '../icons/icons'

type ChipProps = {
  /** Icon shown before the text. */
  icon?: IconName
  /** Shows a remove button. */
  removable?: boolean
  /** Accessible name of the remove button. Default: `Remove tag`. */
  removeLabel?: string
  /** Transparent chip with a border. */
  outline?: boolean
  /** Dark chip, e.g. the selected filter. */
  active?: boolean
}

withDefaults(defineProps<ChipProps>(), {
  removeLabel: 'Remove tag',
})

const emit = defineEmits<{
  /** Requests removal. The parent decides whether to remove the tag. */
  remove: []
}>()
</script>

<template>
  <span class="chip" :class="{ outline, active, removable }">
    <UiIcon v-if="icon" :name="icon" size="var(--icon-size-md)" />
    <slot />
    <button
      v-if="removable"
      class="chip-remove"
      type="button"
      :aria-label="removeLabel"
      @click="emit('remove')"
    >
      <UiIcon name="close" size="var(--icon-size-md)" />
    </button>
  </span>
</template>

<style scoped>
/* ---------- Chip ---------- */
.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--control-height-sm);
  padding: 0 var(--space-3);
  background: var(--color-surface-muted);
  border: var(--border-width-thin) solid transparent;
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  white-space: nowrap;
}

.chip.outline {
  background: transparent;
  border-color: var(--color-border);
}

.chip.active {
  color: var(--color-text-inverse);
  background: var(--color-ink);
}

/* ---------- Remove action ---------- */
.chip.removable {
  padding-inline-end: 0;
  gap: var(--space-1);
}

.chip-remove {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: var(--control-height-sm);
  height: var(--control-height-sm);
  margin-block: calc(-1 * var(--border-width-thin));
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: none;
  color: inherit;
}

/* Keep the visible pill compact while reserving a full tap target for removal. */
@media (pointer: coarse) {
  .chip-remove {
    width: var(--touch-target-size);
    height: var(--touch-target-size);
    margin-block: calc((var(--control-height-sm) - var(--touch-target-size)) / 2 - var(--border-width-thin));
  }
}

.chip-remove:hover {
  opacity: var(--chip-remove-opacity-hover);
}
</style>
