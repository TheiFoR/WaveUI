<script setup lang="ts">
import { UiPanel } from 'wave-ui-kit'

import { readToken } from '../data/readToken'

const samples = [
  { step: '5xl', label: 'Hero' },
  { step: '4xl', label: 'Display' },
  { step: '3xl', label: 'Heading' },
  { step: '2xl', label: 'Heading' },
  { step: 'xl', label: 'Heading' },
  { step: 'lg', label: 'Title' },
  { step: 'md', label: 'Body large' },
  { step: 'sm', label: 'Body' },
  { step: 'xs', label: 'Caption' },
  { step: '2xs', label: 'Overline' },
]

const rows = samples.map(({ step, label }) => ({
  step,
  label,
  size: readToken(`text-${step}`),
  lineHeight: readToken(`line-height-${step}`),
}))
</script>

<template>
  <UiPanel title="Typography" class="type-panel">
    <p>Font size / line height</p>
    <ul class="type-ramp">
      <li v-for="row in rows" :key="row.step">
        <span
          class="sample"
          :class="{ heading: row.step.endsWith('xl') }"
          :style="{ fontSize: row.size, lineHeight: row.lineHeight }"
        >
          {{ row.label }}
        </span>
        <strong>{{ row.step }}</strong>
        <span>{{ row.size }} / {{ row.lineHeight }}</span>
      </li>
    </ul>
  </UiPanel>
</template>

<style scoped>
.type-panel {
  display: flex;
  flex-direction: column;
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

p {
  margin-bottom: var(--space-3);
}

.type-ramp {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  justify-content: space-between;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--space-5) auto;
  align-items: baseline;
  gap: var(--space-1-5);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.sample {
  color: var(--color-ink);
}

.heading {
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-tight);
}

strong {
  color: var(--color-ink);
  font-weight: var(--font-weight-medium);
}
</style>
