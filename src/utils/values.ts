import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'

// A read whose named values take `+` as a space, as a form reads a query value, for a platform
// that writes a space as `+` in a path too. A literal `+` in such a value cannot be read. A read
// with no `+` in those values comes back as it was.
export const readPlusAsSpace = <Match extends { values: UrlValues }>(
  match: Match | undefined,
  names: Array<string>,
): Match | undefined => {
  if (!match) {
    return
  }

  const values: UrlValues = { ...match.values }
  let isRespelled = false

  for (const name of names) {
    const value = values[name]

    if (isString(value) && value.includes('+')) {
      values[name] = value.replaceAll('+', ' ')
      isRespelled = true
    }
  }

  return isRespelled ? { ...match, values } : match
}

// The host label of a name that may hold `_`, which a host cannot: a journal named `alice_b` is
// served at `alice-b.{domain}`.
export const getHostLabel = (name: string): string => {
  return name.replaceAll('_', '-')
}
