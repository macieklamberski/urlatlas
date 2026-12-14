import { decodePercent, isString, setKey } from 'trousse'
import type { UrlRawValues, UrlValues } from 'urlmason'

// A read whose named values take a raw `+` as a space, as a form reads a query value, for a
// platform that writes a space as `+` in a path too. A `+` the URL writes as `%2B` stays a plus, so
// `C%2B%2B+code` reads `C++ code`. A read with no raw `+` in those values comes back as it was.
export const readPlusAsSpace = <Match extends { values: UrlValues; rawValues?: UrlRawValues }>(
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
    const raw = match.rawValues?.[name]

    if (!isString(value) || !isString(raw) || !raw.includes('+')) {
      continue
    }

    // A `{+name}` value a table returns as written keeps its escapes, any other reads decoded.
    const spacedValue =
      value === raw ? raw.replaceAll('+', ' ') : decodePercent(raw.replaceAll('+', '%20'))

    setKey(values, name, spacedValue)
    isRespelled = true
  }

  return isRespelled ? { ...match, values } : match
}

// The host label of a name that may hold `_`, which a host cannot: a journal named `alice_b` is
// served at `alice-b.{domain}`.
export const getHostLabel = (name: string): string => {
  return name.replaceAll('_', '-')
}
