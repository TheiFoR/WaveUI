<script setup lang="ts">
import { shallowRef } from 'vue'
import { InputStatus, UiInput, UiPanel, UiSearchInput, UiSlider } from 'wave-ui-kit'

const pacedQuery = shallowRef('')
const sliderValue = shallowRef(0.13)
</script>

<template>
  <UiPanel id="inputs" title="Inputs">
    <div class="input-examples">
      <div class="input-group">
        <UiInput
          label="Project name"
          placeholder="Enter a project name"
          message="This name appears in your project list."
        />

        <UiInput model-value="Wave UI" label="Focused" focused />

        <UiInput
          model-value="example.com"
          label="Error"
          :status="InputStatus.Error"
          message="Include https:// or http:// at the start."
        />

        <UiInput
          model-value="https://example.com"
          label="Success"
          :status="InputStatus.Success"
          message="The link is valid."
        />
      </div>

      <section class="input-group">
        <h3>Search</h3>
        <UiSearchInput aria-label="Search" placeholder="Search projects, people, docs" />

        <UiSearchInput
          label="Paced search"
          placeholder="One query per 1000 ms"
          :emit-interval="1000"
          :message="`Sent: ${pacedQuery || '—'}`"
          @search="pacedQuery = $event"
        />
      </section>

      <section id="slider" class="input-group">
        <div class="slider-header">
          <h3>Slider</h3>
          <output for="example-slider">{{ Number(sliderValue.toFixed(4)) }}</output>
        </div>
        <UiSlider id="example-slider" v-model="sliderValue" label="Example slider" />
      </section>
    </div>
  </UiPanel>
</template>

<style scoped>
.input-examples {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.input-group {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-3);
  overflow-wrap: anywhere;
}

#slider {
  scroll-margin-top: var(--space-6);
}

.slider-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.slider-header output {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

h3 {
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-sm);
}
</style>
