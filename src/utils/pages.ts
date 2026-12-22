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
const ampersandEntityRegex = /^(?:amp;)+/i
// The rest of an entity behind its `#`, as `038;key` of `&#038;key` or `x3D;` of `&#x3D;`.
const entityRestRegex = /^#(?:\d+|x[\da-f]+);/i
// A `=` and a `_` written as an HTML entity.
const equalsEntityRegex = /&(?:amp;)*(?:equals|#0*61|#x0*3d);/gi
const underscoreEntityRegex = /&(?:amp;)*(?:lowbar|underbar|#0*95|#x0*5f);/gi
// The separators a parameter follows, as written or escaped any number of times.
const separatorRegex = /[&;?#]|%(?:25)*(?:26|3b|3f|23)/i
// An ASCII character escaped any number of times, as `%26` or `%2526`.
const asciiEscapeRegex = /%(?:25)*([0-7][\da-f])/gi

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

const decodeAsciiEscapes = (text: string): string => {
  return text.replace(asciiEscapeRegex, (_, hex: string) => {
    return String.fromCharCode(Number.parseInt(hex, 16))
  })
}

const decodeEntities = (text: string): string => {
  return text.replace(equalsEntityRegex, '=').replace(underscoreEntityRegex, '_')
}

// Matches a parameter of these names at the start of a text or behind any separator, so one
// written with `;`, behind a second `?` or inside a nested URL is found too. A name with no `=`
// carries no token: `#key` is an anchor and `q=%23key` a search.
const composeParamRegex = (names: Array<string>): RegExp => {
  const name = names.map(escapeRegex).join('|')

  return new RegExp(`(?:^|[&;?#])[\\s+]*(?:${name})[\\s+]*(?:\\[[^\\]]*\\][\\s+]*)?=`, 'i')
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

  const readUrl: typeof table.readUrl = (url: string, readOptions?: UrlReadOptions) => {
    const match = table.readUrl(url, readOptions)

    return match && decodeReservedValues(match)
  }

  const droppedParams = [...feedParams, ...tokenParams]
  const tokenRegex = tokenParams.length > 0 ? composeParamRegex(tokenParams) : undefined

  const holdsToken = (text: string): boolean => {
    return tokenRegex?.test(decodeEntities(decodeAsciiEscapes(text))) ?? false
  }

  // A path with an escaped `?`, or with `&` and no `?`, carries the query of the feed. It ends
  // before the segment's first separator.
  const cutTokenPath = (path: string): string => {
    const segments = path.split('/')

    for (const [index, segment] of segments.entries()) {
      if (holdsToken(segment)) {
        const [kept] = segment.split(separatorRegex)

        return [...segments.slice(0, index), holdsToken(kept) ? '' : kept].join('/')
      }
    }

    return path
  }

  const isPageParam = (name: string): boolean => {
    return !isAnyOf(name.replace(ampersandEntityRegex, ''), droppedParams)
  }

  const getMainUrl: typeof table.getMainUrl = (url, mainOptions) => {
    const mainUrl = table.getMainUrl(url, mainOptions)
    const parsedUrl = droppedParams.length > 0 ? parseUrl(mainUrl) : undefined

    if (!parsedUrl) {
      return mainUrl
    }

    if (tokenRegex) {
      parsedUrl.pathname = cutTokenPath(parsedUrl.pathname)
      parsedUrl.search = decodeEntities(parsedUrl.search)
    }

    const pairs = filterQuery(parsedUrl, isPageParam).slice(1).split('&')
    parsedUrl.search = pairs.filter((pair) => !holdsToken(pair)).join('&')

    // An `&` or a `=` copied from markup as a numeric entity turns the rest of the query into the
    // fragment.
    if (
      tokenRegex &&
      (entityRestRegex.test(parsedUrl.hash) || holdsToken(parsedUrl.hash.slice(1)))
    ) {
      parsedUrl.hash = ''
    }

    return parsedUrl.href
  }

  return { ...table, readUrl, getMainUrl }
}
