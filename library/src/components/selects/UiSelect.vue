<script setup lang="ts">
import { computed, nextTick, ref, useId, useTemplateRef, watch } from 'vue'

import { useClickOutside } from '../../composables/useClickOutside'
import { getNextIndex } from '../../utils/listNavigation'
import UiIcon from '../icons/UiIcon.vue'

import type { SelectProps } from './types'

const props = defineProps<SelectProps>()
const model = defineModel<string>({ default: '' })

// Each label opens its own field, even when a page has multiple selects.
const id = useId()
const root = useTemplateRef<HTMLElement>('root')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const isOpen = ref(false)
const isEmpty = computed(() => props.options.length === 0)
const selectedIndex = computed(() => props.options.indexOf(model.value))

// Options can disappear while the parent reloads the list.
watch(isEmpty, (empty) => {
  if (empty)
    isOpen.value = false
})

// An outside click should keep focus on whatever the user clicked.
useClickOutside(root, () => {
  isOpen.value = false
})

/** Wait for Vue to render the options before focusing the selection or the first row. */
async function openList(): Promise<void> {
  if (!props.expanded)
    isOpen.value = true

  await nextTick()
  root.value?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus()
}

/** Return focus to the field after a choice or Escape. */
function closeList(): void {
  isOpen.value = false
  trigger.value?.focus()
}

/** Confirm the choice. The inline list stays visible. */
function selectOption(option: string): void {
  model.value = option
  closeList()
}

/** Arrow keys, Home and End change the value immediately. */
function moveSelection(event: KeyboardEvent): void {
  const next = getNextIndex(event.key, selectedIndex.value, props.options.length)
  if (next !== null) {
    model.value = props.options[next]
    openList()
  }
}
</script>

<template>
  <div
    ref="root"
    class="select"
    @keydown.up.down.home.end.prevent="moveSelection"
    @keydown.tab="isOpen = false"
  >
    <label class="select-label" :for="expanded ? undefined : id">{{ label }}</label>

    <button
      v-if="!expanded"
      :id="id"
      ref="trigger"
      type="button"
      class="select-trigger"
      :disabled="isEmpty"
      aria-haspopup="listbox"
      :aria-label="`${label} ${model}`"
      :aria-expanded="isOpen"
      :aria-controls="isOpen ? `${id}-list` : undefined"
      @click="isOpen ? closeList() : openList()"
    >
      <span class="select-value">{{ model }}</span>
      <UiIcon class="select-icon" name="down" size="var(--icon-size-md)" />
    </button>

    <div
      v-if="!isEmpty && (expanded || isOpen)"
      :id="`${id}-list`"
      class="select-menu"
      :class="{ floating: !expanded }"
      role="listbox"
      :aria-label="label"
      @keydown.esc.prevent="closeList"
    >
      <button
        v-for="(option, index) in options"
        :key="option"
        class="select-option"
        type="button"
        role="option"
        :aria-selected="model === option"
        :tabindex="index === Math.max(selectedIndex, 0) ? 0 : -1"
        @click="selectOption(option)"
      >
        {{ option }}
        <UiIcon v-if="model === option" name="check" size="var(--icon-size-sm)" />
      </button>
    </div>
  </div>
</template>

<style scoped>
/* ---------- Field layout ---------- */
.select {
  position: relative;
  min-width: 0;
}

.select-trigger,
.select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  text-align: start;
}

.select-label {
  display: block;
  margin-bottom: var(--space-1-5);
  color: var(--color-ink);
  font-size: var(--text-xs);
  line-height: var(--line-height-xs);
  font-weight: var(--font-weight-medium);
  -webkit-tap-highlight-color: transparent;
}

.select-trigger {
  width: 100%;
  min-height: var(--control-height-md);
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--radius-md);
  corner-shape: var(--radius-shape-round);
  background: var(--color-surface-muted);
  color: var(--color-ink);
  font-size: var(--control-font-size-md);
  line-height: var(--line-height-sm);
  transition: background-color var(--duration-fast);
}

@media (hover: hover) {
  .select-trigger:where(:enabled):hover {
    background: var(--field-bg-hover);
  }
}

.select-trigger:focus,
.select-trigger[aria-expanded='true'] {
  background: var(--color-surface);
  outline: var(--border-width-thin) solid var(--color-info);
  outline-offset: calc(-1 * var(--border-width-thin));
}

.select-value {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.select-icon {
  flex-shrink: 0;
  color: var(--color-text-muted);
  transition: transform var(--duration-fast);
}

.select-trigger[aria-expanded='true'] .select-icon {
  transform: rotate(180deg);
}

/* ---------- Dropdown and options ---------- */
.select-menu {
  padding: var(--space-1);
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-md);
  corner-shape: var(--radius-shape-round);
  background: var(--color-surface);
  box-shadow: var(--shadow-md);
}

.select-menu.floating {
  position: absolute;
  inset-inline: 0;
  top: calc(100% + var(--space-2));
  z-index: var(--z-dropdown);
}

.select-option {
  width: 100%;
  padding: var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  corner-shape: var(--radius-shape-round);
  background: transparent;
  font-size: var(--text-sm);
  line-height: var(--line-height-sm);
  overflow-wrap: anywhere;
}

.select-option:hover,
.select-option[aria-selected='true'] {
  background: var(--color-surface-muted);
}

.select-option:focus-visible {
  outline-offset: 0;
}

@media (pointer: coarse) {
  .select-option {
    min-height: var(--touch-target-size);
  }
}
</style>
