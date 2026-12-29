<script setup lang="ts">
import { UiPanel } from 'wave-ui-kit'

import { readToken } from '../data/readToken'

const emit = defineEmits<{ notify: [message: string] }>()

const neutrals = [950, 900, 800, 700, 600, 500, 400, 300, 200, 100, 50]
const palette = [
  'black',
  ...neutrals.map(step => `neutral-${step}`),
  'white',
  'white-overlay',
  'green-300',
  'green-500',
  'amber-500',
  'red-300',
  'red-500',
  'blue-100',
  'blue-300',
  'blue-500',
]

const colors = palette.map(name => ({
  name,
  label: name === 'white-overlay' ? 'Overlay' : name.replace('neutral-', '').replace('-', ' '),
  value: readToken(`color-${name}`),
}))

/** Keep the value available even on a local HTTP page without clipboard access. */
async function copyColor(value: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value)
    emit('notify', `Copied ${value}`)
  }
  catch {
    emit('notify', `Color value · ${value}`)
  }
}
</script>

<template>
  <UiPanel title="Colors">
    <div class="colors">
      <button
        v-for="color in colors"
        :key="color.name"
        type="button"
        :aria-label="`Copy ${color.name} ${color.value}`"
        :title="`--color-${color.name}`"
        @click="copyColor(color.value)"
      >
        <span class="swatch" :class="{ overlay: color.name === 'white-overlay' }">
          <span :style="{ backgroundColor: color.value }" />
        </span>
        <strong>{{ color.label }}</strong>
        <small>{{ color.value }}</small>
      </button>
    </div>
  </UiPanel>
</template>

<style scoped>
.colors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--space-16), 1fr));
  gap: var(--space-5) var(--space-3);
}

button {
  display: grid;
  justify-items: start;
  gap: var(--space-1);
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ink);
  font-size: var(--text-xs);
  line-height: var(--line-height-xs);
}

strong {
  font-weight: var(--font-weight-medium);
  text-transform: capitalize;
}

small {
  font-size: inherit;
  color: var(--color-text-muted);
}

.swatch {
  width: var(--space-12);
  aspect-ratio: 1;
  margin-bottom: var(--space-1);
  border-radius: var(--radius-full);
  transition: transform var(--duration-fast);
}

.swatch > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  box-shadow: inset 0 0 0 var(--border-width-thin) var(--color-shadow);
}

/* Show the white overlay on a dark surface. */
.overlay {
  background: var(--color-ink-soft);
}

@media (hover: hover) {
  button:hover .swatch {
    transform: translateY(calc(-1 * var(--space-0-5)));
  }
}

button:active .swatch {
  transform: scale(var(--scale-pressed));
}
</style>
