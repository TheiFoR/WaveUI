const styles = getComputedStyle(document.documentElement)

/** Display the same CSS value that the components use, including its unit. */
export function readToken(name: string): string {
  return styles.getPropertyValue(`--${name}`).trim()
}
