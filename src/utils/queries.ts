import { decodePercent, getQueryParam } from 'trousse'

// One pair of a query: the text between two `&`, written back as it is.
export type QueryPair = {
  text: string
  // The text before the first `=` and the text behind it, undefined for a bare name such as `rss`.
  rawName: string
  rawValue?: string
  // The name with `+` and `%20` both a space, and an escape that is no UTF-8 as written.
  name: string
}

// A URL's href cut once. `search` holds a bare `?` and `hash` a bare `#`, which the `search` and
// `hash` of a URL leave out.
export type HrefParts = {
  base: string
  search?: string
  hash: string
}

// `&amp;` between two pairs leaves the second one behind `&` with this in front.
export const entityPrefix = 'amp;'

const leadingQuestionMarkRegex = /^\?/
const pairSeparatorRegex = /=(.*)/s
const hrefRegex = /^(?<base>[^?#]*)(?<search>\?[^#]*)?(?<hash>#.*)?$/s

export const cutHref = (url: URL): HrefParts => {
  const groups = hrefRegex.exec(url.href)?.groups

  return {
    base: groups?.base ?? url.href,
    search: groups?.search,
    hash: groups?.hash ?? '',
  }
}

// A raw value as `URLSearchParams` reads it: a `+` is a space, an escape that is no UTF-8 U+FFFD.
export const decodeQueryValue = (value: string): string => {
  const options = { preserveEmptyValues: true, trimValues: false }

  return getQueryParam(`=${value}`, '', options) ?? ''
}

export const toPair = (text: string): QueryPair => {
  const [rawName, rawValue] = text.split(pairSeparatorRegex)

  return {
    text,
    rawName,
    rawValue,
    name: decodePercent(rawName.replaceAll('+', ' ')),
  }
}

// A pair written behind `&amp;`: it sits behind another pair and starts with `amp;`.
export const isEntityPair = (pair: QueryPair, index: number): boolean => {
  return index > 0 && pair.text.startsWith(entityPrefix)
}

// `&amp;` between two pairs read as `&`: the pair behind it loses its leading `amp;`.
export const readAmpersandEntities = (pairs: Array<QueryPair>): Array<QueryPair> => {
  return pairs.map((pair, index) => {
    if (!isEntityPair(pair, index)) {
      return pair
    }

    return toPair(pair.text.slice(entityPrefix.length))
  })
}

// A pair that ends in `=` with a value written behind it, as `id=` and `5` give `id=5`.
export const appendValue = (pair: QueryPair, valueText: string): QueryPair => {
  return {
    ...pair,
    text: `${pair.text}${valueText}`,
    rawValue: `${pair.rawValue ?? ''}${valueText}`,
  }
}

// The only reader of a query. One leading `?` is dropped and a `#` ends the query. An empty pair
// stays in the list, so a bare `?` is one empty pair and no query is no pair.
export const parseQuery = (search: string | undefined): Array<QueryPair> => {
  if (search === undefined) {
    return []
  }

  const [query] = search.split('#')

  return query.replace(leadingQuestionMarkRegex, '').split('&').map(toPair)
}

// A table writes a query sorted by name, in a main URL and in a built one alike, so one feed has
// one spelling whatever order the URL or the row had. Pairs of one name keep their order, and an
// empty pair is dropped.
export const sortPairs = (pairs: Array<QueryPair>): Array<QueryPair> => {
  // A name is read in any case, so two cases of one name are one name here too.
  return pairs
    .filter((pair) => pair.text)
    .toSorted((left, right) => {
      const leftName = left.name.toLowerCase()
      const rightName = right.name.toLowerCase()

      if (leftName === rightName) {
        return 0
      }

      return leftName < rightName ? -1 : 1
    })
}

// The only writer of a query: the pairs as they are behind one `?`, and nothing for no pair.
export const writeQuery = (pairs: Array<QueryPair>): string => {
  if (pairs.length === 0) {
    return ''
  }

  return `?${pairs.map((pair) => pair.text).join('&')}`
}

// A URL's href with another query: the parts `cutHref` gave around the pairs.
export const writeHref = (parts: HrefParts, pairs: Array<QueryPair>): string => {
  return `${parts.base}${writeQuery(pairs)}${parts.hash}`
}

// The pairs as `URLSearchParams` reads them: the names and values of the query they write.
export const toSearchParams = (pairs: Array<QueryPair>): URLSearchParams => {
  return new URLSearchParams(writeQuery(pairs))
}
