import { getCurrentInstance, onBeforeUnmount, toValue } from 'vue'

import type { MaybeRefOrGetter } from 'vue'

export type LatestValueThrottle<T> = {
  /** Queues a value; it replaces any value still waiting. */
  push: (value: T) => void
  /** Sends the waiting value now, if there is one (e.g. when the user lets go). */
  flush: () => void
  /** Drops the waiting value without sending it. */
  cancel: () => void
}

/**
 * Passes a fast stream of values (a dragged slider, typing) on at a calm pace: the first value
 * goes out at once, then at most one every `intervalMs`, and always the latest one — values that
 * were overtaken while waiting are dropped. The last value is never lost: it goes out when its
 * turn comes, or at once on `flush`.
 *
 * An interval of 0 or less passes every value on immediately.
 *
 * @param send - Receives the values that go out.
 * @param intervalMs - Minimum time between two values, in milliseconds; may be a ref or getter.
 *
 * @example
 * const throttle = useLatestValueThrottle((value: number) => emit('update:modelValue', value), () => props.emitInterval)
 */
export function useLatestValueThrottle<T>(
  send: (value: T) => void,
  intervalMs: MaybeRefOrGetter<number>,
): LatestValueThrottle<T> {
  let waiting: { value: T } | null = null
  let lastSentAt = Number.NEGATIVE_INFINITY
  let timer: ReturnType<typeof setTimeout> | undefined

  function clearTimer(): void {
    if (timer !== undefined)
      clearTimeout(timer)
    timer = undefined
  }

  function sendWaiting(): void {
    clearTimer()
    if (!waiting)
      return

    const { value } = waiting
    waiting = null
    lastSentAt = performance.now()
    send(value)
  }

  function push(value: T): void {
    waiting = { value }
    const interval = toValue(intervalMs)
    const wait = lastSentAt + interval - performance.now()

    if (interval <= 0 || wait <= 0) {
      sendWaiting()
      return
    }

    timer ??= setTimeout(sendWaiting, wait)
  }

  function cancel(): void {
    clearTimer()
    waiting = null
  }

  // Inside a component, nothing is sent after it is gone.
  if (getCurrentInstance())
    onBeforeUnmount(cancel)

  return { push, flush: sendWaiting, cancel }
}
