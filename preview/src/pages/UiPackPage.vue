<script setup lang="ts">
import { onBeforeUnmount, shallowRef } from 'vue'
import { ToastType, UiToast } from 'wave-ui-kit'

import PreviewHeader from '../components/PreviewHeader.vue'
import ComponentsSection from '../showcase/ComponentsSection.vue'
import FoundationsSection from '../showcase/FoundationsSection.vue'

type Notice = { title: string, type: ToastType, description: string }

const toast = shallowRef<Notice | null>(null)
const toastDurationMs = 3800
let timer: number

/** Replace the current notice and restart its dismissal timer. */
function notify(title: string, type: ToastType = ToastType.Success, description = ''): void {
  window.clearTimeout(timer)
  toast.value = { title, type, description }
  timer = window.setTimeout(() => (toast.value = null), toastDurationMs)
}

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <main class="kit">
    <PreviewHeader />

    <section aria-labelledby="styles">
      <h2 id="styles">Styles</h2>
      <FoundationsSection @notify="notify" />
    </section>

    <section aria-labelledby="components">
      <h2 id="components">Components</h2>
      <ComponentsSection @notify="notify" />
    </section>
  </main>

  <div class="live-toast" role="status">
    <Transition name="notice">
      <UiToast v-if="toast" v-bind="toast" @close="toast = null" />
    </Transition>
  </div>
</template>

<style scoped>
.kit {
  max-width: 1680px;
  margin: 0 auto;
  padding: var(--space-6);
}

.kit > section {
  margin-top: var(--space-8);
}

h2 {
  margin-bottom: var(--space-4);
  scroll-margin-top: var(--space-5);
  font-size: var(--text-xl);
  line-height: var(--line-height-xl);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-tight);
}

.live-toast {
  position: fixed;
  inset-inline-end: var(--space-5);
  bottom: var(--space-5);
  z-index: var(--z-dropdown);
  width: min(365px, calc(100% - var(--space-10)));
  pointer-events: none;
}

.live-toast > * {
  box-shadow: var(--shadow-lg);
  pointer-events: auto;
}

.notice-enter-active,
.notice-leave-active {
  transition:
    transform var(--duration-normal),
    opacity var(--duration-normal);
}

.notice-enter-from,
.notice-leave-to {
  transform: translateY(var(--space-2));
  opacity: 0;
}

@media (max-width: 700px) {
  .kit {
    padding: var(--space-4);
  }

  .kit > section {
    margin-top: var(--space-5);
  }
}
</style>
