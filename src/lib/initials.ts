/** Two-letter (or short) initials for company / avatar fallbacks. */
export function toInitials(label: string): string {
  const tokens = label.match(/[A-Za-z0-9]+/g) ?? []
  if (tokens.length >= 2) {
    return (tokens[0]!.charAt(0) + tokens[1]!.charAt(0)).toUpperCase()
  }
  if (tokens.length === 1) {
    return tokens[0]!.slice(0, 2).toUpperCase()
  }
  return "?"
}
