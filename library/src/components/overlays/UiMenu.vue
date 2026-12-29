<script setup lang="ts">
/**
 * A list of actions. The parent decides when to show or hide the menu.
 *
 * @example <UiMenu :items="[{ text: 'Share', icon: 'share' }]" @select="runAction" />
 */
import { computed } from 'vue'

import { getNextIndex } from '../../utils/listNavigation'
import UiIcon from '../icons/UiIcon.vue'

import type { MenuProps } from './types'

const props = withDefaults(defineProps<MenuProps>(), {
  label: 'Actions',
})

const emit = defineEmits<{
  /** Sends the action's value, falling back to its visible text. */
  select: [value: string]
}>()

// Reserve the same icon space for every row in a mixed menu.
const hasIcons = computed(() => props.items.some(item => item.icon))

/** Move focus in display order, skipping dividers and disabled actions. */
function moveFocus(event: KeyboardEvent): void {
  const menu = event.currentTarget as HTMLElement
  const buttons = Array.from(menu.querySelectorAll<HTMLButtonElement>('button:enabled'))
  const currentIndex = buttons.findIndex(button => button === event.target)
  const nextIndex = getNextIndex(event.key, currentIndex, buttons.length)

  if (nextIndex !== null)
    buttons[nextIndex].focus()
}
</script>

<template>
  <div
    class="ui-menu"
    role="menu"
    :aria-label="label"
    @keydown.up.down.home.end.prevent="moveFocus"
  >
    <template v-for="(item, index) in items" :key="item.value ?? item.text">
      <div v-if="item.separator && index > 0" class="ui-menu-divider" role="separator" />

      <button
        class="ui-menu-item"
        type="button"
        role="menuitem"
        :disabled="item.disabled"
        @click="emit('select', item.value ?? item.text)"
      >
        <span v-if="hasIcons" class="ui-menu-icon">
          <UiIcon v-if="item.icon" :name="item.icon" size="var(--icon-size-md)" />
        </span>
        {{ item.text }}
      </button>
    </template>
  </div>
</template>

<style scoped>
/* ---------- Menu ---------- */
.ui-menu {
  width: 100%;
  max-width: var(--menu-max-width);
  min-width: 0;
  padding: var(--space-1);
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-md);
  corner-shape: var(--radius-shape-round);
  background: var(--color-surface);
  box-shadow: var(--shadow-md);
}

.ui-menu-divider {
  height: var(--border-width-thin);
  margin: var(--space-1) var(--space-3);
  background: var(--color-border);
}

/* ---------- Actions ---------- */
.ui-menu-item {
  display: flex;
  align-items: center;
  gap: var(--space-2-5);
  width: 100%;
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--radius-sm);
  corner-shape: var(--radius-shape-round);
  background: transparent;
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  line-height: var(--line-height-sm);
  text-align: start;
  overflow-wrap: anywhere;
  transition: background-color var(--duration-instant);
}

.ui-menu-icon {
  display: flex;
  flex: 0 0 var(--icon-size-md);
  color: var(--color-text-secondary);
}

@media (pointer: coarse) {
  .ui-menu-item {
    min-height: var(--touch-target-size);
  }
}

/* ---------- States ---------- */
@media (hover: hover) {
  .ui-menu-item:enabled:hover {
    background: var(--color-surface-muted);
  }
}

.ui-menu-item:enabled:active {
  background: var(--color-surface-pressed);
}

.ui-menu-item:focus-visible {
  outline-offset: 0;
}

.ui-menu-item:disabled {
  opacity: var(--opacity-disabled);
}
</style>
