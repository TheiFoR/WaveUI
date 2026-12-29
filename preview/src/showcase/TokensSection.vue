<script setup lang="ts">
import { UiPanel } from 'wave-ui-kit'

import { readToken } from '../data/readToken'

const spaceSteps = [1, 2, 3, 4, 6, 8, 12, 16]

const corners = [
  { title: 'Radius', steps: ['xs', 'sm', 'md', 'lg', 'full'], squircle: false },
  { title: 'iOS radius', steps: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'], squircle: true },
]

const componentRadii = {
  checkbox: 'xs',
  field: 'md',
  menu: 'md',
  toast: 'lg',
  panel: '2xl',
  button: 'full',
}

const shadows = [
  { label: 'None', value: 'none' },
  { label: 'XS', value: 'var(--shadow-xs)' },
  { label: 'S', value: 'var(--shadow-sm)' },
  { label: 'M', value: 'var(--shadow-md)' },
  { label: 'L', value: 'var(--shadow-lg)' },
]

function radiusLabel(step: string): string {
  return step === 'full' ? 'Full' : readToken(`radius-${step}`)
}
</script>

<template>
  <UiPanel title="Spacing" class="tokens-panel">
    <div class="token-row spacing">
      <div v-for="step in spaceSteps" :key="step" class="token-item">
        <span class="space-bar" :style="{ height: `var(--space-${step})` }" />
        <small>{{ readToken(`space-${step}`) }}</small>
      </div>
    </div>

    <template v-for="row in corners" :key="row.title">
      <h3>{{ row.title }}</h3>
      <div class="radius-grid">
        <div v-for="step in row.steps" :key="step" class="token-item">
          <span
            class="radius-tile"
            :class="{ 'is-squircle': row.squircle }"
            :style="{ borderRadius: `var(--radius-${step})` }"
          />
          <small>{{ radiusLabel(step) }}</small>
        </div>
      </div>
    </template>
    <p class="squircle-note">Your browser draws these as regular corners.</p>

    <h3>Component corners</h3>
    <dl class="radius-roles">
      <div v-for="(size, component) in componentRadii" :key="component">
        <dt>{{ component }}</dt>
        <dd>{{ radiusLabel(size) }}</dd>
      </div>
    </dl>

    <h3>Shadows</h3>
    <div class="token-row shadows">
      <div v-for="shadow in shadows" :key="shadow.label" class="token-item">
        <span class="shadow-sample" :style="{ boxShadow: shadow.value }" />
        <small>{{ shadow.label }}</small>
      </div>
    </div>
  </UiPanel>
</template>

<style scoped>
.token-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-1);
}

.token-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.token-item small {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

.tokens-panel h3 {
  margin: var(--space-5) 0 var(--space-3);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}

/* ---------- Spacing: bars as tall as the token ---------- */
.space-bar {
  display: block;
  width: var(--space-4);
  background: var(--color-border-strong);
  border-radius: var(--radius-xs);
}

/* ---------- Corners ---------- */
.radius-grid {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  justify-content: space-between;
  gap: var(--space-3) var(--space-1);
}

.radius-tile {
  display: block;
  width: min(100%, var(--space-10));
  aspect-ratio: 1;
  background: var(--color-border-strong);
  /* The plain row always shows regular corners, whatever the kit default is. */
  corner-shape: var(--radius-shape-round);
}

/* iOS "continuous corners": a superellipse instead of a circular arc. */
.radius-tile.is-squircle {
  corner-shape: var(--radius-shape);
  background: var(--color-ink-soft);
}

.squircle-note {
  display: none;
  margin-top: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

@supports not (corner-shape: squircle) {
  .squircle-note {
    display: block;
  }
}

.radius-roles {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-1) var(--space-5);
  margin: 0;
  font-size: var(--text-xs);
}

.radius-roles div {
  display: flex;
  justify-content: space-between;
  text-transform: capitalize;
}

.radius-roles dd {
  margin: 0;
  color: var(--color-text-secondary);
}

/* ---------- Shadows ---------- */
.shadows {
  gap: var(--space-2);
  padding: var(--space-3) var(--space-2);
  background: var(--color-surface-raised);
  border-radius: var(--radius-md);
}

.shadows .token-item {
  flex: 1;
  min-width: 0;
}

.shadow-sample {
  display: block;
  width: 100%;
  max-width: var(--space-12);
  height: var(--space-10);
  background: var(--color-surface);
  border-radius: var(--radius-sm);
}
</style>
