<script setup lang="ts">
/**
 * Notification card with an icon, a title, an optional description
 * and a close button. For announcements, render it inside an existing live region.
 *
 * @example <UiToast type="error" title="Couldn’t save" @close="hide" />
 */
import UiIconButton from '../buttons/UiIconButton.vue'
import UiIcon from '../icons/UiIcon.vue'
import { ToastType } from './types'

import type { IconName } from '../icons/icons'

type ToastProps = {
  /** Kind of message; sets the icon and its color. Default: `success`. */
  type?: ToastType
  title: string
  description?: string
}

withDefaults(defineProps<ToastProps>(), {
  type: ToastType.Success,
})

const emit = defineEmits<{
  /** The close button was clicked. */
  close: []
}>()

const toastIcons = {
  [ToastType.Info]: 'info',
  [ToastType.Success]: 'success',
  [ToastType.Warning]: 'warning',
  [ToastType.Error]: 'circle-x',
} satisfies Record<ToastType, IconName>
</script>

<template>
  <div class="toast" :class="`toast--${type}`">
    <UiIcon class="toast-symbol" :name="toastIcons[type]" filled />
    <div class="toast-copy">
      <strong class="toast-title">{{ title }}</strong>
      <p v-if="description" class="toast-description">{{ description }}</p>
    </div>
    <UiIconButton
      class="toast-close"
      icon="close"
      :label="`Dismiss ${title}`"
      variant="bare-muted"
      size="sm"
      @click="emit('close')"
    />
  </div>
</template>

<style scoped>
.toast {
  display: grid;
  grid-template-columns: var(--icon-size-2xl) minmax(0, 1fr) auto;
  align-items: start;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-radius: var(--radius-lg);
  corner-shape: var(--radius-shape);
  background: var(--color-surface-muted);
  color: var(--color-text-secondary);
}

.toast-symbol {
  width: var(--icon-size-2xl);
  height: var(--icon-size-2xl);
  stroke: var(--color-text-inverse);
}

/* Center the close icon on the title while keeping the full hit area. */
.toast-close {
  margin-block-start: calc((var(--line-height-md) - var(--control-height-sm)) / 2);
  margin-inline-end: calc((var(--icon-size-2xl) - var(--control-height-sm)) / 2);
}

.toast--success .toast-symbol {
  color: var(--color-success);
}

.toast--info .toast-symbol {
  color: var(--color-ink);
}

.toast--warning .toast-symbol {
  color: var(--color-warning);
}

.toast--error .toast-symbol {
  color: var(--color-error);
}

.toast-copy {
  overflow-wrap: anywhere;
}

.toast-title {
  display: block;
  color: var(--color-ink);
  font-size: var(--text-md);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-md);
}

.toast-description {
  margin: var(--space-1) 0 0;
  font-size: var(--text-sm);
  line-height: var(--line-height-sm);
}
</style>
