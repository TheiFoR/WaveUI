<script setup lang="ts">
/**
 * Dialog window on top of the page, built on the native `<dialog>`.
 * Escape, a click on the dark background or the close button closes it,
 * and focus returns to the element that opened it.
 *
 * With `inline` it renders just the panel in place, e.g. on a documentation page;
 * the close button then emits `close`.
 *
 * @example <UiModal v-model="isOpen" title="Add from link">…</UiModal>
 */
import { useId, useTemplateRef, watchPostEffect } from 'vue'

import UiIconButton from '../buttons/UiIconButton.vue'

import type { ModalProps } from './types'

defineProps<ModalProps>()

const emit = defineEmits<{
  /** A click inside the panel or on its backdrop. */
  click: [event: MouseEvent]
  /** The dialog closed, or the inline panel's close button was pressed. */
  close: []
}>()

/** Open or closed. */
const open = defineModel<boolean>({ default: false })

const dialog = useTemplateRef<HTMLDialogElement>('dialogEl')
const titleId = useId()

/** Element that had focus before the dialog opened; it gets focus back on close. */
let opener: HTMLElement | null = null

// Sync after render, including when an inline panel becomes a dialog.
watchPostEffect(() => {
  const element = dialog.value
  if (!element || element.open === open.value)
    return

  if (open.value) {
    opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    element.showModal()
    return
  }

  element.close()
  opener?.focus()
  opener = null
})

/** All dismissal paths end in the native close event, including changes to v-model. */
function handleClose(): void {
  // A new dialog may already be open when a queued close event arrives.
  if (!dialog.value?.open)
    open.value = false

  emit('close')
}

/** Let the parent prevent backdrop dismissal with @click.prevent. */
function handleClick(event: MouseEvent): void {
  emit('click', event)
  if (event.target === dialog.value && !event.defaultPrevented)
    open.value = false
}
</script>

<template>
  <section v-if="inline" class="modal-content" @click="emit('click', $event)">
    <header class="modal-header">
      <h3 class="modal-title">{{ title }}</h3>
      <UiIconButton
        icon="close"
        :label="title ? `Close ${title}` : 'Close'"
        variant="bare"
        size="sm"
        @click="emit('close')"
      />
    </header>
    <slot />
  </section>
  <Teleport v-else to="body">
    <dialog
      class="modal-dialog"
      ref="dialogEl"
      :aria-labelledby="titleId"
      @cancel.prevent="open = false"
      @close="handleClose"
      @click="handleClick"
    >
      <section class="modal-content">
        <header class="modal-header">
          <h3 :id="titleId" class="modal-title">{{ title }}</h3>
          <UiIconButton
            icon="close"
            :label="title ? `Close ${title}` : 'Close'"
            variant="bare"
            size="sm"
            @click="open = false"
          />
        </header>
        <slot />
      </section>
    </dialog>
  </Teleport>
</template>

<style scoped>
/* ---------- Dialog and backdrop ---------- */
.modal-dialog {
  width: min(var(--modal-max-width), calc(100vw - var(--space-9)));
  padding: 0;
  border: var(--border-width-thin) solid var(--color-border-highlight);
  border-radius: var(--radius-lg);
  corner-shape: var(--radius-shape);
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-dialog);
}

.modal-dialog::backdrop {
  background: var(--color-backdrop);
  backdrop-filter: blur(var(--modal-backdrop-blur));
}

/* ---------- Shared content ---------- */
.modal-content {
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  corner-shape: var(--radius-shape);
  background: var(--color-surface-glass);
  box-shadow: var(--shadow-lg);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-5);
  gap: var(--space-3);
}

.modal-title {
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
}

/* ---------- Actions ---------- */
.modal-content :deep(.modal-actions) {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  margin-top: var(--space-7);
}

.modal-content :deep(.modal-actions .ui-button) {
  min-width: var(--modal-button-min-width);
}
</style>
