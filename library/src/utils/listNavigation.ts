/**
 * Return the next list index, or null for an empty list or unrelated key.
 * With no selection (index -1), ArrowDown starts at the top and ArrowUp at the bottom.
 */
export function getNextIndex(key: string, currentIndex: number, count: number): number | null {
  if (count <= 0)
    return null

  switch (key) {
    case 'Home': return 0
    case 'End': return count - 1
    case 'ArrowDown': return (currentIndex + 1) % count
    case 'ArrowUp': return currentIndex <= 0 ? count - 1 : currentIndex - 1
    default: return null
  }
}
