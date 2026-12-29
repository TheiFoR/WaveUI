<script setup lang="ts">
/**
 * Plain white block with an optional title, for grouping content on a page.
 *
 * @example <UiPanel title="Buttons">…</UiPanel>
 */

type PanelProps = {
  /** Heading at the top of the panel. */
  title?: string
}

defineProps<PanelProps>()
</script>

<template>
  <section class="ui-panel">
    <h2 v-if="title" class="ui-panel-title">{{ title }}</h2>
    <slot />
  </section>
</template>

<style scoped>
.ui-panel {
  min-width: 0;
  padding: var(--space-5);
  border-radius: var(--radius-2xl);
  corner-shape: var(--radius-shape);
  background: var(--panel-bg);
}

.ui-panel-title {
  margin-bottom: var(--space-5);
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-sm);
  letter-spacing: var(--tracking-tight);
}
</style>
