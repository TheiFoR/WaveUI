import type { IconName } from '../icons/icons'

/** One item of `UiMenu`. */
export type MenuItem = {
  text: string
  icon?: IconName
  /** Sent with the `select` event. Defaults to `text`. */
  value?: string
  disabled?: boolean
  /** Draws a divider above the item. */
  separator?: boolean
}

export type MenuProps = {
  items: MenuItem[]
  /** Accessible name for the list of actions. */
  label?: string
}

export type ModalProps = {
  title?: string
  /** Renders the panel in place instead of a dialog window. */
  inline?: boolean
}

export type TooltipProps = {
  text: string
  /** Keep the hint visible without hover or focus, e.g. in a preview. */
  visible?: boolean
}
