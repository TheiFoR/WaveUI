<script setup lang="ts">
/**
 * Text link styled for navigation menus. Renders `<a>` by default,
 * or `<button>` for actions that do not change the page.
 *
 * @example <UiNavButton href="/library">Library</UiNavButton>
 */
import { computed } from 'vue'

import { ButtonType, NavButtonTag, NavButtonVariant } from './types'

import type { ButtonEmits, PreviewState } from './types'

type NavButtonProps = {
  /** HTML element to render. Default: `a`. */
  as?: NavButtonTag
  /** Link target, used when `as` is `a`. */
  href?: string
  /** Look of the link. Default: `default`. */
  variant?: NavButtonVariant
  /** Native button type, used when `as` is `button`. Default: `button`. */
  type?: ButtonType
  /** Forces the hover or pressed look, for documentation pages. */
  previewState?: PreviewState
  disabled?: boolean
}

const props = withDefaults(defineProps<NavButtonProps>(), {
  as: NavButtonTag.Anchor,
  variant: NavButtonVariant.Default,
  type: ButtonType.Button,
})

const emit = defineEmits<ButtonEmits>()

/** CSS classes for the variant and the forced state. */
const classes = computed(() => [
  `ui-nav-button--${props.variant}`,
  props.previewState && `is-${props.previewState}`,
])
</script>

<template>
  <a
    v-if="as === NavButtonTag.Anchor"
    :href="disabled ? undefined : href"
    :aria-disabled="disabled || undefined"
    :tabindex="disabled ? -1 : undefined"
    class="ui-nav-button"
    :class="classes"
    @click="!disabled && emit('click', $event)"
  >
    <slot />
  </a>
  <button
    v-else
    :type="type"
    class="ui-nav-button"
    :class="classes"
    :disabled="disabled"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
.ui-nav-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--control-height-md);
  min-height: var(--control-height-md);
  padding: var(--space-1) 0;
  border: 0;
  background: transparent;
  color: var(--color-ink-strong);
  font: inherit;
  font-size: var(--control-font-size-md);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color var(--duration-fast);
}

.ui-nav-button--default:hover,
.ui-nav-button--default.is-hover {
  color: var(--color-text-muted);
}

.ui-nav-button--default:active,
.ui-nav-button--default.is-pressed {
  color: var(--color-text-secondary);
}

.ui-nav-button:focus-visible {
  outline: var(--border-width-thin) solid var(--color-text-muted);
  outline-offset: var(--space-1);
}

.ui-nav-button:disabled,
.ui-nav-button[aria-disabled='true'] {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
}
</style>
