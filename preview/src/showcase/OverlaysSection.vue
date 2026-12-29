<script setup lang="ts">
import { ToastType, UiIconButton, UiMenu, UiPanel, UiTooltip } from 'wave-ui-kit'

import { itemActions } from '../data/itemActions'
import LinkDialogExample from './LinkDialogExample.vue'

const emit = defineEmits<{
  notify: [title: string, type?: ToastType, description?: string]
}>()

/** Share copies the current URL. The other menu items only demonstrate selection. */
async function runAction(action: string): Promise<void> {
  if (action !== 'Share') {
    emit('notify', action, ToastType.Info, 'Demo only. Nothing changed.')
    return
  }

  try {
    await navigator.clipboard.writeText(location.href)
    emit('notify', 'Preview link copied', ToastType.Success, location.href)
  }
  catch {
    emit('notify', 'Share this preview', ToastType.Info, location.href)
  }
}
</script>

<template>
  <UiPanel id="overlays" title="Overlays">
    <LinkDialogExample
      @added="emit('notify', 'Link added', ToastType.Success, 'Demo only. Nothing was saved.')"
    />

    <h3>Tooltips &amp; menus</h3>
    <div class="menu-example">
      <UiTooltip text="More actions" visible>
        <UiIconButton
          icon="more"
          label="More actions"
          variant="bare"
          size="sm"
          @click="emit('notify', 'More actions are in the menu')"
        />
      </UiTooltip>
      <UiMenu :items="itemActions" label="Item actions" @select="runAction" />
    </div>
  </UiPanel>
</template>

<style scoped>
h3 {
  margin: var(--space-6) 0 var(--space-3);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
}

.menu-example {
  display: grid;
  grid-template-columns: 1fr 2fr;
  align-items: start;
  justify-items: center;
  gap: var(--space-4);
}
</style>
