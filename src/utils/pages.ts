import { decodePercent, isString, setKey } from 'trousse'
import {
  defineTable,
  type UrlReadOptions,
  type UrlRow,
  type UrlTable,
  type UrlValues,
} from 'urlmason'
import type { PlatformTableOptions } from '../types.js'
import type { ExactRow } from './rows.js'

const reservedNameRegex = /\{\+(\w+)\}/g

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

// One table of a platform's page URLs. A row that refuses a URL, by a check or by a parameter
// that tells rows apart, passes it to the next row that fits, so a looser row can take it. A read
// returns every value decoded, a `{+name}` value too, so `Win%2064/Release` reads as
// `Win 64/Release` and a build encodes it once.
export const definePageUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
  options: PlatformTableOptions = {},
): UrlTable<Row['key'], Row> => {
  const table = defineTable<Row>(rows, {
    ...options,
    defaults: { scheme: 'https', ...options.defaults },
    lenient: { slashRun: true, hostWww: true, ...options.lenient },
    isFallThrough: true,
  })

  const readUrl: typeof table.readUrl = (url: string, readOptions?: UrlReadOptions) => {
    const match = table.readUrl(url, readOptions)

    return match && decodeReservedValues(match)
  }

  return { ...table, readUrl }
}
