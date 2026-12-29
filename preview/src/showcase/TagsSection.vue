<script setup lang="ts">
import { computed, ref } from 'vue'
import { UiButton, UiChip, UiIconButton, UiPanel } from 'wave-ui-kit'

const tags = ref(['Vue', 'TypeScript'])
const availableTags = ['Vite', 'CSS', 'Figma', 'TypeScript', 'Vue']
const nextTag = computed(() => availableTags.find(name => !tags.value.includes(name)))

function addTag(): void {
  if (nextTag.value)
    tags.value.push(nextTag.value)
}

function removeTag(tag: string): void {
  tags.value = tags.value.filter(item => item !== tag)
}
</script>

<template>
  <UiPanel id="tags" title="Tags">
    <div class="tag-types">
      <UiChip icon="globe">Websites</UiChip>
      <UiChip icon="smartphone">Apps</UiChip>
      <UiChip icon="user">People</UiChip>
      <UiChip icon="bookmark">Saved</UiChip>
    </div>
    <div v-if="tags.length" class="selected-tags">
      <UiChip
        v-for="tag in tags"
        :key="tag"
        removable
        :remove-label="`Remove ${tag}`"
        @remove="removeTag(tag)"
      >
        {{ tag }}
      </UiChip>
    </div>
    <div class="add-tags">
      <UiButton variant="tertiary" icon="plus" size="sm" :disabled="!nextTag" @click="addTag">
        Add
      </UiButton>
      <UiIconButton
        icon="plus"
        label="Add another tag"
        size="sm"
        class="dashed"
        :disabled="!nextTag"
        @click="addTag"
      />
    </div>
  </UiPanel>
</template>

<style scoped>
.tag-types,
.selected-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.selected-tags {
  margin-top: var(--space-6);
}

.add-tags {
  display: flex;
  gap: var(--space-4);
  margin-top: var(--space-4);
}

.dashed {
  border: var(--border-width-thin) dashed var(--color-border-strong);
}
</style>
