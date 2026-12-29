<script setup lang="ts">
/**
 * Rounded text button with an optional icon on the left.
 *
 * @example <UiButton variant="secondary" icon="plus" @click="add">Add</UiButton>
 */
import { computed } from 'vue'

import UiIcon from '../icons/UiIcon.vue'
import { ButtonSize, ButtonType, ButtonVariant } from './types'

import type { ButtonEmits, PreviewState } from './types'
import type { IconName } from '../icons/icons'

type ButtonProps = {
  /** Look of the button: primary, secondary, tertiary, accent or accent-secondary. Default: `primary`. */
  variant?: ButtonVariant
  /** Size of the button. Default: `md`. */
  size?: ButtonSize
  /** Native button type. Default: `button`, so it never submits a form by accident. */
  type?: ButtonType
  /** Icon shown before the text. */
  icon?: IconName
  /** Fills the icon, e.g. for a solid play triangle. */
  iconFilled?: boolean
  /** Forces the hover or pressed look, for documentation pages. */
  previewState?: PreviewState
  disabled?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: ButtonVariant.Primary,
  size: ButtonSize.Medium,
  type: ButtonType.Button,
})

const emit = defineEmits<ButtonEmits>()

/** CSS classes for the variant, the size, the icon and the forced state. */
const classes = computed(() => [
  `ui-button--${props.variant}`,
  `ui-button--${props.size}`,
  props.icon && 'ui-button--with-icon',
  props.previewState && `is-${props.previewState}`,
])
</script>

<template>
  <button
    :type="type"
    class="ui-button"
    :class="classes"
    :disabled="disabled"
    @click="emit('click', $event)"
  >
    <UiIcon v-if="icon" class="ui-button-icon" :name="icon" :filled="iconFilled" />
    <slot />
  </button>
</template>

<style scoped>
/* ---------- Base ---------- */
/* Only colors animate: the button never moves, grows or casts a shadow. */
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  min-width: var(--control-height-md);
  min-height: var(--control-height-md);
  padding: 0 var(--space-4);
  border: var(--border-width-thin) solid transparent;
  border-radius: var(--radius-full);
  font-size: var(--control-font-size-md);
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
  transition:
    background-color var(--duration-normal) ease,
    color var(--duration-normal) ease;
}

/* ---------- Primary: dark fill ---------- */
.ui-button--primary {
  background: var(--color-ink-strong);
  color: var(--color-text-inverse);
}

.ui-button--primary:hover:not(:disabled),
.ui-button--primary.is-hover {
  background: var(--button-primary-bg-hover);
}

.ui-button--primary:active:not(:disabled),
.ui-button--primary.is-pressed {
  background: var(--color-ink-strong);
}

/* ---------- Secondary: outline that fills with its border color on hover ---------- */
.ui-button--secondary {
  background: transparent;
  color: var(--color-ink-soft);
  border-color: var(--color-border);
}

.ui-button--secondary:hover:not(:disabled),
.ui-button--secondary.is-hover {
  background: var(--color-border);
}

/* Pressed keeps the hover fill, a little lighter. */
.ui-button--secondary:active:not(:disabled),
.ui-button--secondary.is-pressed {
  background: var(--button-secondary-bg-active);
}

/* ---------- Tertiary: plain text that turns black on hover and press ---------- */
.ui-button--tertiary {
  background: transparent;
  color: var(--button-tertiary-text);
}

.ui-button--tertiary:hover:not(:disabled),
.ui-button--tertiary:active:not(:disabled),
.ui-button--tertiary.is-hover,
.ui-button--tertiary.is-pressed {
  color: var(--color-ink-strong);
}

/* ---------- Accent: blue fill, like primary ---------- */
.ui-button--accent {
  background: var(--button-accent);
  color: var(--color-text-inverse);
}

.ui-button--accent:hover:not(:disabled),
.ui-button--accent.is-hover {
  background: var(--button-accent-hover);
}

.ui-button--accent:active:not(:disabled),
.ui-button--accent.is-pressed {
  background: var(--button-accent);
}

/* ---------- Accent secondary: blue outline that fills blue on hover ---------- */
.ui-button--accent-secondary {
  background: transparent;
  color: var(--button-accent);
  border-color: var(--button-accent);
}

.ui-button--accent-secondary:hover:not(:disabled),
.ui-button--accent-secondary.is-hover {
  background: var(--button-accent);
  color: var(--color-text-inverse);
}

/* Pressed keeps the fill, a little lighter. */
.ui-button--accent-secondary:active:not(:disabled),
.ui-button--accent-secondary.is-pressed {
  background: var(--button-accent-active);
  border-color: var(--button-accent-active);
  color: var(--color-text-inverse);
}

/* ---------- Sizes (md is the base) ---------- */
.ui-button--sm {
  min-width: var(--control-height-sm);
  min-height: var(--control-height-sm);
  padding: 0 var(--space-3);
  font-size: var(--control-font-size-sm);
}

.ui-button--lg {
  min-width: var(--control-height-lg);
  min-height: var(--control-height-lg);
  padding: 0 var(--space-6);
  font-size: var(--text-md);
}

/* Expand the touch target without changing the small button's visible height. */
@media (pointer: coarse) {
  .ui-button--sm {
    position: relative;
    min-width: var(--touch-target-size);
  }

  .ui-button--sm::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    top: 50%;
    height: var(--touch-target-size);
    transform: translateY(-50%);
  }
}

/* ---------- Leading icon ---------- */
.ui-button-icon {
  flex-shrink: 0;
  width: var(--control-icon-md);
  height: var(--control-icon-md);
}

.ui-button--sm .ui-button-icon {
  width: var(--control-icon-sm);
  height: var(--control-icon-sm);
}

.ui-button--lg .ui-button-icon {
  width: var(--control-icon-lg);
  height: var(--control-icon-lg);
}

/* Icons have empty space inside their box, so the icon side gets 4px less
   padding: this makes the button look equally spaced on both sides. */
.ui-button--with-icon {
  padding-left: var(--space-3);
}

.ui-button--sm.ui-button--with-icon {
  padding-left: var(--space-2);
}

.ui-button--lg.ui-button--with-icon {
  padding-left: var(--space-5);
}

/* ---------- Disabled ---------- */
.ui-button:disabled {
  opacity: var(--opacity-disabled);
}

</style>
