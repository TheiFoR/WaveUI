<script setup lang="ts">
/**
 * Text field with an optional label and validation message.
 * Any other attribute (`type`, `maxlength`, `disabled`…) goes to the `<input>`.
 *
 * @example <UiInput v-model="name" label="Name" status="error" message="Required" />
 */
import { computed, useId } from 'vue'

import UiIcon from '../icons/UiIcon.vue'
import { InputStatus } from './types'

import type { FieldProps } from './types'

// Forward native attributes and listeners to the input.
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldProps>(), {
  id: () => useId(),
})

/** Text in the field. */
const model = defineModel<string>({ default: '' })

// Keep the caller's hint and the field message available to screen readers.
const messageId = computed(() => props.message ? `${props.id}-message` : undefined)
const describedBy = computed(() =>
  [props.ariaDescribedby, messageId.value].filter(Boolean).join(' ') || undefined,
)
</script>

<template>
  <div class="ui-field">
    <label v-if="label" class="ui-field-label" :for="id">{{ label }}</label>

    <div class="ui-field-body">
      <input
        :id="id"
        v-model="model"
        class="ui-field-control"
        :class="{ 'is-focused': focused }"
        type="text"
        :placeholder="placeholder"
        :aria-label="label ? undefined : placeholder"
        :aria-invalid="status === InputStatus.Error || undefined"
        :aria-describedby="describedBy"
        v-bind="$attrs"
      />

      <UiIcon
        v-if="status"
        filled
        class="ui-field-status"
        :class="`ui-field-status--${status}`"
        :name="status"
        size="var(--icon-size-lg)"
      />
    </div>

    <p v-if="message" :id="messageId" class="ui-field-message">{{ message }}</p>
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

