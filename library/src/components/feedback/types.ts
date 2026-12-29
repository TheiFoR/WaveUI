/** Kind of `UiToast`; sets its icon and color. */
export const ToastType = {
  Success: 'success',
  Info: 'info',
  Warning: 'warning',
  Error: 'error',
} as const

export type ToastType = (typeof ToastType)[keyof typeof ToastType]
