/** Validation state for text and search fields. */
export const InputStatus = {
  Error: 'error',
  Success: 'success',
} as const

export type InputStatus = (typeof InputStatus)[keyof typeof InputStatus]

export type FieldProps = {
  /** Native input ID. Generated when omitted. */
  id?: string
  /** IDs of external hints to read alongside the field's own message. */
  ariaDescribedby?: string
  label?: string
  placeholder?: string
  /** Shows the validation icon and marks errors for assistive technology. */
  status?: InputStatus
  /** Forces the focused look for documentation pages. */
  focused?: boolean
  /** Hint or validation text under the field. */
  message?: string
}

export type SearchInputProps = FieldProps & {
  /** Accessible name and tooltip for the clear button. */
  clearLabel?: string
  /** Minimum time between search events while typing, in milliseconds. */
  emitInterval?: number
  /** Trim the emitted query while keeping the text in the field intact. */
  trim?: boolean
}

export type SliderProps = {
  /** Accessible name for the slider. */
  label?: string
  disabled?: boolean
}
