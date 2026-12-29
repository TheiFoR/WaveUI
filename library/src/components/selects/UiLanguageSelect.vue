<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'

import { useClickOutside } from '../../composables/useClickOutside'
import { getNextIndex } from '../../utils/listNavigation'
import UiIconButton from '../buttons/UiIconButton.vue'
import UiIcon from '../icons/UiIcon.vue'

import type { LanguageSelectProps } from './types'

const props = withDefaults(defineProps<LanguageSelectProps>(), {
  ariaLabel: 'Select language',
})

/** The parent receives the language code, e.g. "en". */
const model = defineModel<string>({ required: true })
const root = useTemplateRef<HTMLElement>('root')
const isOpen = ref(false)
const isDisabled = computed(() => props.disabled || props.options.length === 0)

useClickOutside(root, () => {
  isOpen.value = false
})

// Close the menu if the parent disables it or clears the list.
watch(isDisabled, (disabled) => {
  if (disabled)
    isOpen.value = false
})

/** Start at the current language, or the first row if the code is unknown. */
async function toggleList(): Promise<void> {
  isOpen.value = !isOpen.value
  if (!isOpen.value)
    return

  await nextTick()
  const selected = props.options.findIndex(option => option.code === model.value)
  focusOption(Math.max(selected, 0))
}

/** Return focus to the globe after a choice or Escape. */
function closeList(): void {
  isOpen.value = false
  root.value?.querySelector<HTMLButtonElement>('[aria-haspopup]')?.focus()
}

/** Browsing the menu leaves the language unchanged until the user confirms. */
function selectLanguage(code: string): void {
  model.value = code
  closeList()
}

/** Read the current display order, even if the parent reordered the languages. */
function focusOption(index: number): void {
  root.value?.querySelectorAll<HTMLButtonElement>('[role="option"]')[index]?.focus()
}

/** Move between languages with the arrow keys, Home and End. */
function moveFocus(event: KeyboardEvent, index: number): void {
  const next = getNextIndex(event.key, index, props.options.length)
  if (next !== null)
    focusOption(next)
}
</script>

<template>
  <div ref="root" class="ui-language-select" @keydown.tab="isOpen = false">
    <UiIconButton
      icon="globe"
      :label="ariaLabel"
      :active="isOpen"
      :disabled="isDisabled"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      @click="toggleList"
    />

    <div
      v-if="isOpen"
      class="ui-language-select__menu ui-scrollbar"
      role="listbox"
      :aria-label="ariaLabel"
      @keydown.esc.prevent="closeList"
    >
      <button
        v-for="(option, index) in options"
        :key="option.code"
        type="button"
        tabindex="-1"
        role="option"
        class="ui-language-select__option"
        :aria-selected="option.code === model"
        @click="selectLanguage(option.code)"
        @keydown.up.down.home.end.prevent="moveFocus($event, index)"
      >
        <UiIcon v-if="option.code === model" name="check" size="var(--control-icon-md)" />
        <span class="ui-language-select__label" :lang="option.code" dir="auto">
          {{ option.label }}
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* ---------- Globe and menu ---------- */
.ui-language-select {
  position: relative;
  display: inline-flex;
}

.ui-language-select__menu {
  position: absolute;
  z-index: var(--z-dropdown);
  top: calc(100% + var(--space-2));
  inset-inline-end: 0;
  width: max-content;
  min-width: min(var(--language-menu-min-width), calc(100vw - var(--space-12)));
  max-width: min(var(--menu-max-width), calc(100vw - var(--space-12)));
  max-height: min(var(--language-menu-max-height), calc(100dvh - var(--space-8)));
  overflow-y: auto;
  overscroll-behavior: contain;

  display: grid;
  gap: var(--space-1);
  padding: var(--space-1);
  border-radius: var(--radius-lg);
  corner-shape: var(--radius-shape-round);
  background: var(--color-surface);
  box-shadow: var(--shadow-lg);
  transform-origin: top right;
  transition:
    opacity var(--duration-instant) ease-out,
    transform var(--duration-instant) ease-out;
}

@starting-style {
  .ui-language-select__menu {
    opacity: 0;
    transform: scale(var(--scale-pressed));
  }
}

/* ---------- Language rows ---------- */
.ui-language-select__option {
  display: grid;
  grid-template-columns: var(--control-icon-md) 1fr;
  align-items: center;
  gap: var(--space-2-5);
  min-height: var(--control-height-md);
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--radius-md);
  corner-shape: var(--radius-shape-round);
  background: transparent;
  color: var(--color-ink);
  font-size: var(--control-font-size-md);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-md);
  text-align: start;
  overflow-wrap: anywhere;
  transition: background-color var(--duration-instant);
}

/* Reserve the first column for the checkmark so the names stay aligned. */
.ui-language-select__label {
  grid-column: 2;
  justify-self: start;
}

/* ---------- Interaction ---------- */
@media (hover: hover) {
  .ui-language-select__option:hover {
    background: var(--color-surface-muted);
  }
}

.ui-language-select__option:active {
  background: var(--color-surface-pressed);
  transition: none;
}

.ui-language-select__option:focus-visible {
  outline-offset: 0;
}
</style>
