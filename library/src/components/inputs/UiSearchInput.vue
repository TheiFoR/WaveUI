<script setup lang="ts">
/**
 * @example <UiSearchInput v-model="query" placeholder="Search" @search="runSearch" />
 */
import { computed, useId, useTemplateRef, watch } from 'vue'

import { useLatestValueThrottle } from '../../composables/useLatestValueThrottle'
import UiIconButton from '../buttons/UiIconButton.vue'
import UiIcon from '../icons/UiIcon.vue'
import { InputStatus } from './types'

import type { SearchInputProps } from './types'

// Forward native attributes and listeners to the search input.
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SearchInputProps>(), {
  id: () => useId(),
  clearLabel: 'Clear search',
  emitInterval: 1000,
  trim: true,
})

const input = useTemplateRef<HTMLInputElement>('searchInput')

/** v-model keeps the text exactly as typed, including spaces. */
const text = defineModel<string>({ default: '' })

/** The parent receives the search query through @search. */
const emit = defineEmits<{ search: [query: string] }>()

// Keep the caller's hint and the field message available to screen readers.
const messageId = computed(() => props.message ? `${props.id}-message` : undefined)
const describedBy = computed(() =>
  [props.ariaDescribedby, messageId.value].filter(Boolean).join(' ') || undefined,
)

const query = computed(() => props.trim ? text.value.trim() : text.value)
const searchWhileTyping = useLatestValueThrottle(sendSearch, () => props.emitInterval)
let lastSentQuery: string | undefined

/** Remember the last search so typing extra spaces doesn't repeat it. */
function sendSearch(value: string): void {
  lastSentQuery = value
  emit('search', value)
}

/** Enter and clearing the field take priority over any pending search. */
function searchNow(): void {
  searchWhileTyping.cancel()
  sendSearch(query.value)
}

/** Keep the field ready for the next query. The watcher handles the empty search. */
function clearSearch(): void {
  text.value = ''
  input.value?.focus()
}

// If the user undoes an edit, discard the pending search for that edit.
watch(text, () => {
  if (query.value === lastSentQuery)
    searchWhileTyping.cancel()
  else if (query.value === '')
    searchNow()
  else
    searchWhileTyping.push(query.value)
})
</script>

<template>
  <div class="ui-field">
    <label v-if="label" class="ui-field-label" :for="id">
      {{ label }}
    </label>

    <div class="ui-field-body">
      <UiIcon class="search-icon" name="search" size="var(--icon-size-lg)" />

      <input
        ref="searchInput"
        :id="id"
        v-model="text"
        class="ui-field-control"
        :class="{ 'is-focused': focused }"
        :placeholder="placeholder"
        :aria-label="label ? undefined : placeholder"
        :aria-invalid="status === InputStatus.Error || undefined"
        :aria-describedby="describedBy"
        v-bind="$attrs"
        type="search"
        @keydown.enter="searchNow"
      />

      <UiIcon
        v-if="status"
        filled
        class="ui-field-status"
        :class="`ui-field-status--${status}`"
        :name="status"
        size="var(--icon-size-lg)"
      />

      <UiIconButton
        v-if="text"
        class="search-clear"
        variant="bare"
        size="sm"
        icon="close"
        :label="clearLabel"
        @mousedown.prevent
        @click="clearSearch"
      />
    </div>

    <p v-if="message" :id="messageId" class="ui-field-message">
      {{ message }}
    </p>
  </div>
</template>

<style scoped>
/* ---------- Field layout ---------- */
.ui-field {
  width: 100%;
  min-width: 0;
}

.ui-field:has(input:disabled) {
  opacity: var(--opacity-disabled);
}

.ui-field-body {
  position: relative;
  display: flex;
  align-items: center;
}

.ui-field-label {
  display: block;
  margin-bottom: var(--space-1-5);
  color: var(--color-ink);
  font-size: var(--text-xs);
  line-height: var(--line-height-xs);
  font-weight: var(--font-weight-medium);
  -webkit-tap-highlight-color: transparent;
}

.ui-field-control {
  width: 100%;
  min-height: var(--control-height-md);
  padding: var(--space-2) var(--space-3);
  padding-inline-start: calc(var(--space-3) + var(--icon-size-lg) + var(--space-2));
  border: 0;
  border-radius: var(--radius-md);
  corner-shape: var(--radius-shape-round);
  background: var(--color-surface-muted);
  color: var(--color-ink);
  font-size: var(--control-font-size-md);
  line-height: var(--line-height-sm);
  transition: background-color var(--duration-fast);
}

.ui-field-control::placeholder {
  color: var(--color-text-muted);
}

/* ---------- Search icon ---------- */
.search-icon {
  position: absolute;
  inset-inline-start: var(--space-3);
  color: var(--color-text-muted);
  pointer-events: none;
}

/* ---------- Clear button ---------- */
.ui-field-control::-webkit-search-cancel-button {
  display: none;
}

.ui-field-control:is(:disabled, [readonly]) ~ .search-clear {
  display: none;
}

.search-clear {
  position: absolute;
  inset-inline-end: var(--space-1);
  color: var(--color-text-muted);
}

.search-clear:hover:enabled,
.search-clear:focus-visible {
  background: var(--field-bg-hover);
  color: var(--color-ink-soft);
}

.search-clear:active:enabled {
  background: var(--color-border-strong);
}

.ui-field-control:read-write:has(~ .search-clear) {
  padding-inline-end: calc(var(--control-height-sm) + var(--space-2));
}

/* ---------- Field states ---------- */
@media (hover: hover) {
  .ui-field-control:where(:enabled:hover) {
    background: var(--field-bg-hover);
  }
}

.ui-field-control:focus,
.ui-field-control.is-focused {
  background: var(--color-surface);
  outline: var(--border-width-thin) solid var(--color-info);
  outline-offset: calc(-1 * var(--border-width-thin));
}

/* ---------- Field validation ---------- */
.ui-field-status {
  position: absolute;
  inset-inline-end: var(--space-3);
  stroke: var(--color-text-inverse);
  pointer-events: none;
}

.ui-field-control:has(+ .ui-field-status) {
  padding-inline-end: calc(var(--space-3) + var(--icon-size-lg) + var(--space-2));
}

.ui-field-control:read-write + .ui-field-status:has(+ .search-clear) {
  inset-inline-end: calc(var(--control-height-sm) + var(--space-2));
}

.ui-field-control:read-write:has(+ .ui-field-status + .search-clear) {
  padding-inline-end: calc(var(--control-height-sm) + var(--icon-size-lg) + var(--space-4));
}

.ui-field-status--error {
  color: var(--color-error);
}

.ui-field-status--success {
  color: var(--color-success);
}

.ui-field-message {
  margin-top: var(--space-1);
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  line-height: var(--line-height-xs);
  overflow-wrap: anywhere;
}
</style>
