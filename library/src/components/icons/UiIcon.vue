<script setup lang="ts">
/**
 * Draws one icon from the Wave icon set (Lucide icons under short names).
 * See `icons.ts` for the list of names.
 *
 * @example <UiIcon name="play" filled />
 */
import { icons } from './icons'

import type { IconName } from './icons'

type IconProps = {
  /** Name from the Wave icon set. */
  name: IconName
  /** Width and height as pixels or a CSS length, such as a size token. */
  size?: number | string
  /** Fills the shape with its CSS text color, usually inherited from its parent. */
  filled?: boolean
}

withDefaults(defineProps<IconProps>(), {
  size: 'var(--icon-size-lg)',
})
</script>

<template>
  <component
    :is="icons[name]"
    class="ui-icon"
    :width="size"
    :height="size"
    stroke-width="var(--icon-stroke-width)"
    :fill="filled ? 'currentColor' : 'none'"
    aria-hidden="true"
  />
</template>
