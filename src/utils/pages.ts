import {
  decodePercent,
  escapeRegex,
  filterQuery,
  isAnyOf,
  isString,
  parseUrl,
  setKey,
} from 'trousse'
import type { UrlReadOptions, UrlRow, UrlTable, UrlValues } from 'urlmason'
import type { PlatformTableOptions } from '../types.js'
import type { ExactRow } from './rows.js'
import { defineTable } from './tables.js'

const reservedNameRegex = /\{\+(\w+)\}/g
// An `&` copied from markup leaves its entity on the name behind it, as `amp;key`.
const ampersandEntityRegex = /^(?:amp;?)+/i
// The rest of an entity behind its `#`, as `038;key` of `&#038;key` or `x3D;` of `&#x3D;`.
const entityRestRegex = /^#(?:\d+|x[\da-f]+);/i
// An ASCII character escaped any number of times, as `%26` or `%2526`.
const asciiEscapeRegex = /%(?:25)*([0-7][\da-f])/gi
// An HTML entity of `=`, `_` or any ASCII character by number, whose `;` can be escaped or missing.
const equalsEntityRegex = /&(?:amp;)*equals(?:;|%(?:25)*3b)/gi
const underscoreEntityRegex = /&(?:amp;)*(?:lowbar|underbar)(?:;|%(?:25)*3b)/gi
const decimalEntityRegex = /&(?:amp;)*#0*(\d{2,3});?/gi
const hexEntityRegex = /&(?:amp;)*#x0*([2-7][\da-f]);?/gi
// The separators of a query written into a path.
const pathSeparatorRegex = /([&;]|%(?:25)*(?:26|3b|3f))/i
const questionMarkRegex = /^%(?:25)*3f$/i
// The text behind a separator: a parameter with its value, or the rest of a folder name.
const pathPairRegex = /^[^/=]*=[^/]*$/
const pathFolderRegex = /^[^=]*\//

// The names a row reads with `{+name}`, which urlmason returns as written, escapes included.
const getReservedNames = (row: UrlRow): Array<string> => {
  const templates = [row.main, ...(row.aliases ?? [])]

  return templates.flatMap((template) => {
    return [...template.matchAll(reservedNameRegex)].map(([, name]) => name)
  })
}

// A read with its `{+name}` values decoded. An escape that does not decode stays as written.
const decodeReservedValues = <Match extends { row: UrlRow; values: UrlValues }>(
  match: Match,
): Match => {
  const values: UrlValues = { ...match.values }

  for (const name of getReservedNames(match.row)) {
    const value = values[name]

    if (isString(value)) {
      setKey(values, name, decodePercent(value))
    }
  }

  return { ...match, values }
}

// A main URL drops the query parameters only a feed takes, `feedParams`, and the ones that carry a
// private token or a login, `tokenParams`. A page takes the other parameters of its feed too, as a
// filter or a sort.
export type PageTableOptions = PlatformTableOptions & {
  feedParams?: Array<string>
  tokenParams?: Array<string>
}

const decodeNamedEntities = (text: string): string => {
  return text.replace(equalsEntityRegex, '=').replace(underscoreEntityRegex, '_')
}

// A text with its escapes and entities decoded, to look for a name in.
const normalizeText = (text: string): string => {
  const decoded = text.replace(asciiEscapeRegex, (_, hex: string) => {
    return String.fromCharCode(Number.parseInt(hex, 16))
  })

  return decodeNamedEntities(decoded)
    .replace(decimalEntityRegex, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(hexEntityRegex, (_, hex: string) => String.fromCharCode(Number.parseInt(hex, 16)))
}

// Matches a parameter of these names at the start of a text or behind any separator, so one
// written with `;`, behind a second `?` or inside a nested URL is found too. A name with no `=`
// carries no token: `#key` is an anchor and `q=%23key` a search.
const composeParamRegex = (names: Array<string>): RegExp => {
  const name = names.map(escapeRegex).join('|')

  return new RegExp(
    `(?:^|[&;?#])(?:amp)?[\\s+]*(?:${name})[\\s+]*(?:\\[[^\\]]{0,64}\\][\\s+]*)?=`,
    'i',
  )
}

type CutTokenPath = (path: string, holdsToken: (text: string) => boolean) => string

// A path with an escaped `?`, or with `&` and no `?`, carries the query of the feed. It ends where
// that query starts. A folder named `key=1` follows no separator, and one named `Why%3F` or `R&D`
// starts no query.
const cutTokenPath: CutTokenPath = (path, holdsToken) => {
  const parts = decodeNamedEntities(path).split(pathSeparatorRegex)
  const tokenIndex = parts.findIndex((part, index) => index > 0 && holdsToken(part))

  if (tokenIndex === -1) {
    return path
  }

  const queryIndex = parts.findIndex((part, index) => {
    const isSeparator = index % 2 === 1

    if (!isSeparator || index >= tokenIndex) {
      return false
    }

    const next = normalizeText(parts[index + 1])

    return questionMarkRegex.test(part) ? !pathFolderRegex.test(next) : pathPairRegex.test(next)
  })
  let end = queryIndex === -1 ? tokenIndex - 1 : queryIndex

  // The `amp` of an entity, `&amp;` once or escaped again, sits between two separators.
  while (end > 1 && isAnyOf(parts[end - 1], 'amp')) {
    end -= 2
  }

  return parts.slice(0, end).join('')
}

// One table of a platform's page URLs. A row that refuses a URL, by a check or by a parameter
// that tells rows apart, passes it to the next row that fits, so a looser row can take it. A read
// returns every value decoded, a `{+name}` value too, so `Win%2064/Release` reads as
// `Win 64/Release` and a build encodes it once.
export const definePageUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
  { feedParams = [], tokenParams = [], ...options }: PageTableOptions = {},
): UrlTable<Row['key'], Row> => {
  const table = defineTable<Row>(rows, {
    ...options,
    lenient: { slashRun: true, hostWww: true, ...options.lenient },
    isFallThrough: true,
  })

  const droppedParams = [...feedParams, ...tokenParams]
  const tokenRegex = tokenParams.length > 0 ? composeParamRegex(tokenParams) : undefined

  const holdsToken = (text: string): boolean => {
    return tokenRegex?.test(normalizeText(text)) ?? false
  }

  // The path is cut before the table reads it, so the row is the one of the page's own path.
  const cutTokenUrl = (url: string): string => {
    const parsedUrl = tokenRegex ? parseUrl(url) : undefined

    if (!parsedUrl) {
      return url
    }

    const path = cutTokenPath(parsedUrl.pathname, holdsToken)

    if (path === parsedUrl.pathname) {
      return url
    }

    parsedUrl.pathname = path

    return parsedUrl.href
  }

  const readUrl: typeof table.readUrl = (url: string, readOptions?: UrlReadOptions) => {
    const match = table.readUrl(cutTokenUrl(url), readOptions)

    return match && decodeReservedValues(match)
  }

  const isPageParam = (name: string): boolean => {
    return !isAnyOf(name.replace(ampersandEntityRegex, ''), droppedParams)
  }

  const getMainUrl: typeof table.getMainUrl = (url, mainOptions) => {
    const mainUrl = table.getMainUrl(cutTokenUrl(url), mainOptions)
    const parsedUrl = droppedParams.length > 0 ? parseUrl(mainUrl) : undefined

    if (!parsedUrl) {
      return mainUrl
    }

    if (!tokenRegex) {
      parsedUrl.search = filterQuery(parsedUrl, isPageParam)

      return parsedUrl.href
    }

    const { hash } = parsedUrl
    const pairs = decodeNamedEntities(parsedUrl.search).slice(1).split('&')
    const keptPairs = pairs.filter((pair) => !holdsToken(pair))
    const lastPair = pairs.at(-1) ?? ''
    const isTokenSplit = !holdsToken(lastPair) && holdsToken(`${lastPair}&${hash}`)

    parsedUrl.search = keptPairs.join('&')
    parsedUrl.search = filterQuery(parsedUrl, isPageParam)

    // An `&` or a `=` copied from markup as a numeric entity turns the rest of the query into the
    // fragment.
    if (entityRestRegex.test(hash) || holdsToken(hash.slice(1)) || isTokenSplit) {
      parsedUrl.hash = ''
    }

    return parsedUrl.href
  }

  return { ...table, readUrl, getMainUrl }
}
