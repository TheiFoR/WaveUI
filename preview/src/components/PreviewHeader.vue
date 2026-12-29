<script setup lang="ts">
import { ref } from 'vue'
import { UiLanguageSelect, UiNavButton } from 'wave-ui-kit'
import { version } from 'wave-ui-kit/package.json'

import { languages } from '../data/languages'
import WaveMark from './WaveMark.vue'

const language = ref('en')
</script>

<template>
  <header class="kit-header">
    <div class="brand">
      <WaveMark />
      <div>
        <h1>Wave</h1>
        <p>by Dayline Systems</p>
      </div>
    </div>

    <nav aria-label="UI kit sections">
      <UiNavButton href="#styles">Styles</UiNavButton>
      <UiNavButton href="#components">Components</UiNavButton>
    </nav>

    <div class="tools">
      <span>UI Kit v{{ version }}</span>
      <UiLanguageSelect
        v-model="language"
        :options="languages"
        aria-label="Preview language"
      />
    </div>
  </header>
</template>

<style scoped>
.brand,
.tools,
nav {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.kit-header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  color: var(--color-ink);
}

.tools {
  justify-self: end;
}

h1 {
  font-size: var(--text-3xl);
  line-height: var(--line-height-3xl);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-tight);
}

p,
.tools span {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

nav {
  gap: var(--space-6);
}

@media (max-width: 700px) {
  .kit-header {
    grid-template-columns: 1fr auto;
    row-gap: var(--space-1);
  }

  h1 {
    font-size: var(--text-2xl);
    line-height: var(--line-height-2xl);
  }

  nav {
    grid-area: 2 / 1 / 3 / -1;
    justify-content: center;
  }
}

@media (max-width: 360px) {
  .tools span {
    display: none;
  }
}
</style>
