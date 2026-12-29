export type ToggleProps = {
  /** Visible next to a checkbox or radio, read by screen readers on a switch. */
  label?: string
}

export type RadioProps<T> = ToggleProps & {
  /** Value assigned to the group's v-model when this option is selected. */
  value: T
  /** Radios with the same name share native keyboard navigation. */
  name?: string
}
