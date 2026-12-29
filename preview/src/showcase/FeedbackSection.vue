<script setup lang="ts">
import { shallowRef } from 'vue'
import { ToastType, UiButton, UiPanel, UiToast } from 'wave-ui-kit'

const examples = [
  {
    type: ToastType.Info,
    title: 'Update available',
    description: 'Reload the page to get it',
  },
  {
    type: ToastType.Success,
    title: 'Changes saved',
    description: 'Your profile is up to date',
  },
  {
    type: ToastType.Warning,
    title: 'Unsaved changes',
    description: 'Save your edits before leaving',
  },
  {
    type: ToastType.Error,
    title: 'Couldn’t save',
    description: 'Check your connection and try again',
  },
]

const notifications = shallowRef(examples)

function dismiss(type: ToastType): void {
  notifications.value = notifications.value.filter(item => item.type !== type)
}
</script>

<template>
  <UiPanel id="feedback" title="Feedback">
    <div class="notifications">
      <UiToast
        v-for="toast in notifications"
        :key="toast.type"
        v-bind="toast"
        @close="dismiss(toast.type)"
      />
      <UiButton v-if="!notifications.length" variant="tertiary" @click="notifications = examples">
        Restore examples
      </UiButton>
    </div>
  </UiPanel>
</template>

<style scoped>
.notifications {
  display: grid;
  gap: var(--space-3);
}
</style>
