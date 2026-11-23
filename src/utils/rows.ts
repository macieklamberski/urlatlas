import type { FeedUrlRow, UrlRow } from '../types.js'

// The rows of a feed table as given, each key a literal type the table's methods take.
export const feedRows = <const Key extends string>(
  rows: Array<FeedUrlRow<Key>>,
): Array<FeedUrlRow<Key>> => {
  return rows
}

// The rows of a page or site table as given, each key a literal type the table's methods take.
export const pageRows = <const Key extends string>(
  rows: Array<UrlRow<Key>>,
): Array<UrlRow<Key>> => {
  return rows
}
