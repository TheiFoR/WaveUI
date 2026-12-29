<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ButtonVariant,
  IconButtonVariant,
  NavButtonVariant,
  UiButton,
  UiIconButton,
  UiNavButton,
  UiPanel,
} from 'wave-ui-kit'

import ButtonStateRow from './ButtonStateRow.vue'

const emit = defineEmits<{ notify: [message: string] }>()

const running = ref(false)
const following = ref(false)
const liked = ref(false)

const buttonVariants = computed(() => [
  {
    label: 'Primary',
    variant: ButtonVariant.Primary,
    icon: running.value ? 'pause' : 'play',
    text: running.value ? 'Pause' : 'Start',
    onClick: toggleRunning,
  },
  {
    label: 'Secondary',
    variant: ButtonVariant.Secondary,
    icon: following.value ? 'user' : 'follow',
    text: following.value ? 'Following' : 'Follow',
    onClick: toggleFollowing,
  },
  {
    label: 'Tertiary',
    variant: ButtonVariant.Tertiary,
    icon: 'more',
    text: 'More',
    onClick: () => emit('notify', 'See Tooltips & menus for more options'),
  },
  {
    label: 'Accent',
    variant: ButtonVariant.Accent,
    icon: 'sparkles',
    text: 'Pro',
    onClick: () => emit('notify', 'Pro trial started'),
  },
  {
    label: 'Accent secondary',
    variant: ButtonVariant.AccentSecondary,
    icon: 'plus',
    text: 'Save',
    onClick: () => emit('notify', 'Saved'),
  },
] as const)

const iconButtonVariants = computed(() => [
  {
    label: 'Default',
    variant: IconButtonVariant.Default,
    icon: 'heart',
    title: liked.value ? 'Unlike' : 'Like',
    filled: liked.value,
    onClick: toggleLike,
  },
  {
    label: 'Bare',
    variant: IconButtonVariant.Bare,
    icon: 'settings',
    title: 'Settings',
    filled: false,
    onClick: () => emit('notify', 'Settings'),
  },
] as const)

const navButtonVariants = [
  { label: 'Default', variant: NavButtonVariant.Default },
]

function toggleRunning(): void {
  running.value = !running.value
  emit('notify', running.value ? 'Started' : 'Paused')
}

function toggleFollowing(): void {
  following.value = !following.value
  emit('notify', following.value ? 'Following' : 'Unfollowed')
}

function toggleLike(): void {
  liked.value = !liked.value
  emit('notify', liked.value ? 'Liked' : 'Like removed')
}
</script>

<template>
  <UiPanel id="buttons" title="Buttons">
    <div class="button-matrix">
      <ButtonStateRow
        v-for="button in buttonVariants"
        :key="button.variant"
        v-slot="{ preview, disabled }"
        class="text-row"
        :label="button.label"
      >
        <UiButton
          class="example-button"
          :variant="button.variant"
          :icon="button.icon"
          :icon-filled="button.icon === 'play'"
          :preview-state="preview"
          :disabled="disabled"
          @click="button.onClick"
        >
          {{ button.text }}
        </UiButton>
      </ButtonStateRow>

      <h3>Icon buttons</h3>
      <ButtonStateRow
        v-for="button in iconButtonVariants"
        :key="button.variant"
        v-slot="{ preview, disabled }"
        :label="button.label"
      >
        <UiIconButton
          :variant="button.variant"
          :icon="button.icon"
          :label="button.title"
          :filled="button.filled"
          :preview-state="preview"
          :disabled="disabled"
          @click="button.onClick"
        />
      </ButtonStateRow>

      <h3>Navigation</h3>
      <ButtonStateRow
        v-for="button in navButtonVariants"
        :key="`nav-${button.variant}`"
        v-slot="{ preview, disabled }"
        :label="button.label"
      >
        <UiNavButton
          :variant="button.variant"
          :preview-state="preview"
          :disabled="disabled"
          href="#buttons"
        >
          Home
        </UiNavButton>
      </ButtonStateRow>
    </div>
  </UiPanel>
</template>

<style scoped>
.button-matrix {
  container-type: inline-size;
  display: grid;
  gap: var(--space-4);
}

.example-button {
  width: 100%;
  max-width: 11rem;
}

h3 {
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
}

/* Leave room for the longest action label, including its icon. */
@container (width < 456px) {
  .text-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (pointer: coarse) {
  @container (width < 540px) {
    .text-row {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
</style>
