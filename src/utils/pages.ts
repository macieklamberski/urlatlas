import { defineTable, type UrlRow, type UrlTable } from 'urlmason'
import type { PlatformTableOptions } from '../types.js'

// One table of a platform's page URLs. A row that refuses a URL, by a check or by a parameter
// that tells rows apart, passes it to the next row that fits, so a looser row can take it.
export const definePageUrls = <const Row extends UrlRow>(
  rows: Array<Row>,
  options: PlatformTableOptions = {},
): UrlTable<Row['key'], Row> => {
  return defineTable(rows, { ...options, isFallThrough: true })
}
