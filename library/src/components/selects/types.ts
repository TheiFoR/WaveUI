export type SelectProps = {
  label: string
  options: string[]
  /** Show the list in place, without a trigger button. */
  expanded?: boolean
}

/** One language in `UiLanguageSelect`. */
export type LanguageOption = {
  /** Short locale code, e.g. `en` or `ru`. */
  code: string
  /** Language name shown in the list. */
  label: string
  /** Optional emoji or flag shown before the name. */
  icon?: string
}

export type LanguageSelectProps = {
  options: LanguageOption[]
  disabled?: boolean
  /** Accessible name for the globe button and the list. */
  ariaLabel?: string
}
