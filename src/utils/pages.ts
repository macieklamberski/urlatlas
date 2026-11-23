import type { PageUrlTableOptions, UrlRow, UrlTable } from '../types.js'
import { defineUrls } from './tables.js'

// One table of a platform's page URLs. A row that refuses a URL, by a check or by a parameter
// that tells rows apart, passes it to the next row that fits, so a looser row can take it.
export const definePageUrls = <const Key extends string>(
  rows: Array<UrlRow<Key>>,
  options: PageUrlTableOptions = {},
): UrlTable<Key, UrlRow<Key>> => {
  return defineUrls(rows, { ...options, isFallThrough: true })
}
