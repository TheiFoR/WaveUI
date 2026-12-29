<script setup lang="ts">
import { ref } from 'vue'
import { UiLanguageSelect, UiPanel, UiSelect } from 'wave-ui-kit'

import { languages } from '../data/languages'

const statuses = ['All statuses', 'Draft', 'In review', 'Active', 'Paused', 'Archived']
const status = ref(statuses[0])
const language = ref('en')
</script>

<template>
  <UiPanel id="selects" title="Selects">
    <div class="select-examples">
      <UiSelect v-model="status" label="Select" :options="statuses" />
      <UiSelect v-model="status" label="Open" :options="statuses" expanded />
      <div class="language-example">
        <span>Language</span>
        <UiLanguageSelect
          v-model="language"
          :options="languages"
          aria-label="Example language"
        />
      </div>
    </div>
  </UiPanel>
</template>

<style scoped>
.select-examples {
  display: grid;
  gap: var(--space-4);
}

.language-example {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
}
</style>
