import { decodePercent, filterQuery, isAnyOf, isString, parseUrl, setKey } from 'trousse'
import type { UrlReadOptions, UrlRow, UrlTable, UrlValues } from 'urlmason'
import type { PlatformTableOptions } from '../types.js'
import type { ExactRow } from './rows.js'
import { defineTable } from './tables.js'

const reservedNameRegex = /\{\+(\w+)\}/g
// An `&` copied from markup leaves its entity on the name behind it, as `amp;key`.
const ampersandEntityRegex = /^(?:amp;)+/i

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

// The query parameters only a feed takes, as the private token of an account, which a main URL
// drops. A page takes the other parameters of its feed too, as a filter or a sort.
export type PageTableOptions = PlatformTableOptions & {
  feedParams?: Array<string>
}

// One table of a platform's page URLs. A row that refuses a URL, by a check or by a parameter
// that tells rows apart, passes it to the next row that fits, so a looser row can take it. A read
// returns every value decoded, a `{+name}` value too, so `Win%2064/Release` reads as
// `Win 64/Release` and a build encodes it once.
export const definePageUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
  { feedParams = [], ...options }: PageTableOptions = {},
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

  const isPageParam = (name: string): boolean => {
    return !isAnyOf(name.replace(ampersandEntityRegex, ''), feedParams)
  }

  const getMainUrl: typeof table.getMainUrl = (url, mainOptions) => {
    const mainUrl = table.getMainUrl(url, mainOptions)
    const parsedUrl = feedParams.length > 0 ? parseUrl(mainUrl) : undefined

    if (!parsedUrl) {
      return mainUrl
    }

    parsedUrl.search = filterQuery(parsedUrl, isPageParam)

    return parsedUrl.href
  }

  return { ...table, readUrl, getMainUrl }
}
