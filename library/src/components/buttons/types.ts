/* ---------- Shared button types ---------- */

export type ButtonEmits = {
  /** Pass the original click to the parent, including keyboard activation. */
  click: [event: MouseEvent]
}

/** Native `type` attribute of a `<button>`. */
export const ButtonType = {
  Button: 'button',
  Submit: 'submit',
  Reset: 'reset',
} as const

export type ButtonType = (typeof ButtonType)[keyof typeof ButtonType]

/** Forces a hover or pressed look without a real pointer, e.g. for documentation. */
export const PreviewState = {
  Hover: 'hover',
  Pressed: 'pressed',
} as const

export type PreviewState = (typeof PreviewState)[keyof typeof PreviewState]

/* ---------- UiButton ---------- */

/** Look of `UiButton`: dark fill, outline, text, or the blue accent fill and outline. */
export const ButtonVariant = {
  Primary: 'primary',
  Secondary: 'secondary',
  Tertiary: 'tertiary',
  Accent: 'accent',
  AccentSecondary: 'accent-secondary',
} as const

export type ButtonVariant = (typeof ButtonVariant)[keyof typeof ButtonVariant]

/** Size of `UiButton`. */
export const ButtonSize = {
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
} as const

export type ButtonSize = (typeof ButtonSize)[keyof typeof ButtonSize]

/* ---------- UiIconButton ---------- */

/** Look of `UiIconButton`: with a background or bare. */
export const IconButtonVariant = {
  Default: 'default',
  Bare: 'bare',
  BareMuted: 'bare-muted',
} as const

export type IconButtonVariant = (typeof IconButtonVariant)[keyof typeof IconButtonVariant]

/** Size of `UiIconButton`. */
export const IconButtonSize = {
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
} as const

export type IconButtonSize = (typeof IconButtonSize)[keyof typeof IconButtonSize]

/* ---------- UiNavButton ---------- */

/** HTML tag rendered by `UiNavButton`. */
export const NavButtonTag = {
  Anchor: 'a',
  Button: 'button',
} as const

export type NavButtonTag = (typeof NavButtonTag)[keyof typeof NavButtonTag]

/** Look of `UiNavButton`. */
export const NavButtonVariant = {
  Default: 'default',
} as const

export type NavButtonVariant = (typeof NavButtonVariant)[keyof typeof NavButtonVariant]
