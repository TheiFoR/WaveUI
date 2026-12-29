<script setup lang="ts">
import { UiIcon, UiPanel } from 'wave-ui-kit'

import { readToken } from '../data/readToken'

const steps = ['xs', 'sm', 'md', 'lg', 'xl', '2xl']
const sizes = steps.map(step => ({
  step,
  value: readToken(`icon-size-${step}`),
}))
</script>

<template>
  <UiPanel id="icons" title="Icons">
    <ul class="icon-sizes" aria-label="Globe icon sizes">
      <li v-for="{ step, value } in sizes" :key="step">
        <UiIcon name="globe" :size="value" />
        <span>{{ step }}</span>
        <small>{{ value }}</small>
      </li>
    </ul>
  </UiPanel>
</template>

<style scoped>
.icon-sizes {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.icon-sizes li {
  display: grid;
  grid-template-rows: var(--space-8) auto auto;
  place-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
}

small {
  font-size: inherit;
  color: var(--color-text-muted);
}
</style>
