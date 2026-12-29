import { onBeforeUnmount, onMounted, toValue } from 'vue'

import type { MaybeRefOrGetter } from 'vue'

/**
 * Calls `handler` when the user presses the pointer anywhere outside `target`.
 * Use it to close a dropdown or popup on an outside click.
 *
 * @param target - The element to watch, usually a template ref.
 * @param handler - Runs on every outside press.
 */
export function useClickOutside(
  target: MaybeRefOrGetter<HTMLElement | null | undefined>,
  handler: (event: PointerEvent) => void,
): void {
  function handlePointerDown(event: PointerEvent): void {
    const element = toValue(target)
    const isOutside = element && event.target instanceof Node && !element.contains(event.target)
    if (isOutside)
      handler(event)
  }

  onMounted(() => document.addEventListener('pointerdown', handlePointerDown))
  onBeforeUnmount(() => document.removeEventListener('pointerdown', handlePointerDown))
}
