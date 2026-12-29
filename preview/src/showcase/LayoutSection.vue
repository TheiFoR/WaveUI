<script setup lang="ts">
import { UiPanel } from 'wave-ui-kit'
</script>

<template>
  <UiPanel id="layout" title="Layout">
    <UiPanel class="panel-example" title="Panel">
      <p>Place content in the default slot. The title is optional.</p>
    </UiPanel>
  </UiPanel>
</template>

<style scoped>
.panel-example {
  background: var(--color-surface-muted);
}

.panel-example p {
  font-size: var(--text-sm);
  line-height: var(--line-height-sm);
}
</style>
