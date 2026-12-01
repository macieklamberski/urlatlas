import { defineTable, type UrlRow, type UrlTable } from 'urlmason'
import type { PlatformTableOptions } from '../types.js'
import type { ExactRow } from './rows.js'

// One table of a platform's page URLs. A row that refuses a URL, by a check or by a parameter
// that tells rows apart, passes it to the next row that fits, so a looser row can take it.
/* @__NO_SIDE_EFFECTS__ */
export const definePageUrls = <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
  options: PlatformTableOptions = {},
): UrlTable<Row['key'], Row> => {
  return defineTable<Row>(rows, {
    ...options,
    lenient: { tenantWww: true, slashRun: true, ...options.lenient },
    isFallThrough: true,
  })
}
