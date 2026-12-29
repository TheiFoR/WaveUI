<script setup lang="ts">
/**
 * Round button that shows only an icon. `label` is required: screen readers
 * read it, and it shows as a tooltip on hover.
 *
 * @example <UiIconButton icon="heart" label="Like" @click="like" />
 */
import { computed } from 'vue'

import UiIcon from '../icons/UiIcon.vue'

import { IconButtonSize, IconButtonVariant } from './types'

import type { ButtonEmits, PreviewState } from './types'
import type { IconName } from '../icons/icons'

type IconButtonProps = {
  /** Use `bare-muted` for a bare button on a muted surface. Default: `default`. */
  variant?: IconButtonVariant
  /** Size of the button. Default: `md`. */
  size?: IconButtonSize
  /** Name of the icon displayed in the button. */
  icon?: IconName
  /** Accessible name and tooltip text. */
  label: string
  /** Fills the icon, e.g. a red heart for "liked". */
  filled?: boolean
  /** Highlights the button, e.g. while shuffle is on. */
  active?: boolean
  /** Forces the hover or pressed look, for documentation pages. */
  previewState?: PreviewState
  disabled?: boolean
}

const props = withDefaults(defineProps<IconButtonProps>(), {
  variant: IconButtonVariant.Default,
  size: IconButtonSize.Medium,
})

const emit = defineEmits<ButtonEmits>()

/** CSS classes for the variant, the size and the current state. */
const classes = computed(() => [
  `icon-button--${props.variant}`,
  `icon-button--${props.size}`,
  props.active && 'is-active',
  props.previewState && `is-${props.previewState}`,
])
</script>

<template>
  <button
    type="button"
    class="icon-button"
    :class="classes"
    :aria-label="label"
    :title="label"
    :disabled="disabled"
    @click="emit('click', $event)"
  >
    <UiIcon v-if="icon" class="icon-button-icon" :name="icon" :filled="filled" />
  </button>
</template>

<style scoped>
/* ---------- Base ---------- */
/* Only the fill color animates: no movement, no shadow. */
.icon-button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--control-height-md);
  height: var(--control-height-md);
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  transition: background-color var(--duration-normal) ease;
}

/* ---------- Default: soft fill ---------- */
.icon-button--default {
  background: var(--color-surface-muted);
}

.icon-button--default:hover:not(:disabled),
.icon-button--default.is-hover,
.icon-button--default.is-active {
  background: var(--icon-button-bg-hover);
}

.icon-button--default:active:not(:disabled),
.icon-button--default.is-pressed {
  background: var(--color-surface-muted);
}

/* ---------- Bare: no fill until hover ---------- */
.icon-button--bare,
.icon-button--bare-muted {
  background: transparent;
}

.icon-button--bare:hover:not(:disabled),
.icon-button--bare.is-hover,
.icon-button--bare.is-active {
  background: var(--color-surface-muted);
}

.icon-button--bare-muted:hover:not(:disabled),
.icon-button--bare-muted.is-hover,
.icon-button--bare-muted.is-active {
  background: var(--icon-button-bare-muted-bg-hover);
}

/* Pressed looks like the default again. */
:is(.icon-button--bare, .icon-button--bare-muted):active:not(:disabled),
:is(.icon-button--bare, .icon-button--bare-muted).is-pressed {
  background: transparent;
}

/* ---------- Sizes (md is the base) ---------- */
.icon-button--sm {
  width: var(--control-height-sm);
  height: var(--control-height-sm);
}

/* Keep the small icon compact while making its edges easier to tap. */
@media (pointer: coarse) {
  .icon-button--sm {
    position: relative;
  }

  .icon-button--sm::before {
    content: '';
    position: absolute;
    inset: calc((var(--control-height-sm) - var(--touch-target-size)) / 2);
  }
}

/* Large buttons have a filled background in both variants. */
.icon-button--lg {
  width: var(--control-height-lg);
  height: var(--control-height-lg);
  background: var(--color-surface-muted);
}

/* ---------- Icon ---------- */
.icon-button-icon {
  width: var(--control-icon-lg);
  height: var(--control-icon-lg);
}

.icon-button--sm .icon-button-icon {
  width: var(--control-icon-sm);
  height: var(--control-icon-sm);
}

.icon-button--lg .icon-button-icon {
  width: var(--icon-size-2xl);
  height: var(--icon-size-2xl);
}

/* ---------- Disabled ---------- */
.icon-button:disabled {
  opacity: var(--opacity-disabled);
}
</style>
