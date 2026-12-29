<script setup lang="ts">
import { ref } from 'vue'
import { InputStatus, UiButton, UiInput, UiModal } from 'wave-ui-kit'

const emit = defineEmits<{ added: [] }>()

const inlineVisible = ref(true)
const open = ref(false)
const link = ref('')
const draft = ref('')
const error = ref('')

/** Start each dialog with a copy so Cancel leaves the inline example intact. */
function openDialog(): void {
  inlineVisible.value = true
  draft.value = link.value
  error.value = ''
  open.value = true
}

function cancelInline(): void {
  inlineVisible.value = false
  link.value = ''
}

function addLink(): void {
  if (!/^https?:\/\//i.test(draft.value.trim()) || !URL.canParse(draft.value)) {
    error.value = 'Enter a valid link starting with https:// or http://'
    return
  }

  open.value = false
  emit('added')
}
</script>

<template>
  <UiModal v-if="inlineVisible" title="Add a link" inline @close="inlineVisible = false">
    <UiInput v-model="link" placeholder="https://example.com" aria-label="Link example" />
    <div class="modal-actions">
      <UiButton variant="secondary" @click="cancelInline">Cancel</UiButton>
      <UiButton @click="openDialog">Add</UiButton>
    </div>
  </UiModal>
  <UiButton v-else variant="secondary" icon="plus" @click="openDialog">
    Open dialog
  </UiButton>

  <UiModal v-model="open" title="Add a link">
    <form @submit.prevent="addLink">
      <UiInput
        v-model="draft"
        label="Link"
        placeholder="https://example.com"
        :status="error ? InputStatus.Error : undefined"
        :message="error"
        @update:model-value="error = ''"
      />
      <div class="modal-actions">
        <UiButton variant="secondary" @click="open = false">Cancel</UiButton>
        <UiButton type="submit">Add</UiButton>
      </div>
    </form>
  </UiModal>
</template>
