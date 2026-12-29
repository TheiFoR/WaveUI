<script setup lang="ts">
import { shallowRef } from 'vue'
import { UiCheckbox, UiIcon, UiPanel, UiRadio, UiSwitch } from 'wave-ui-kit'

const notificationsEnabled = shallowRef(true)
const checkedValue = shallowRef(true)
const uncheckedValue = shallowRef(false)
const mixedValue = shallowRef(false)
const indeterminateValue = shallowRef(true)
const selectedRadio = shallowRef<'selected' | 'unselected'>('selected')
</script>

<template>
  <UiPanel id="toggles" title="Toggles">
    <div class="toggle-examples">
      <div class="switch-row">
        <span class="switch-badge">
          <UiIcon name="bell" />
        </span>
        <span class="switch-text">
          <strong>Notifications</strong>
          <small>Email updates</small>
        </span>
        <UiSwitch v-model="notificationsEnabled" label="Notifications" />
      </div>
      <div class="check-examples">
        <UiCheckbox v-model="checkedValue" label="Checked" />
        <UiCheckbox v-model="uncheckedValue" label="Unchecked" />
        <UiCheckbox
          v-model="mixedValue"
          v-model:indeterminate="indeterminateValue"
          label="Indeterminate"
        />
      </div>
      <div class="radio-examples">
        <UiRadio
          v-model="selectedRadio"
          value="selected"
          label="Selected"
          name="demo-radio"
        />
        <UiRadio
          v-model="selectedRadio"
          value="unselected"
          label="Unselected"
          name="demo-radio"
        />
      </div>
    </div>
  </UiPanel>
</template>

<style scoped>
.toggle-examples {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.switch-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.switch-badge {
  width: var(--control-height-md);
  height: var(--control-height-md);
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: var(--color-surface-muted);
  border-radius: var(--radius-full);
}

.switch-text {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.switch-text strong {
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}

.switch-text small {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

.check-examples,
.radio-examples {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

@media (max-width: 560px) {
  .toggle-examples {
    gap: var(--space-5);
  }
}
</style>
