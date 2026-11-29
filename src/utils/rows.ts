import type { UrlRow } from 'urlmason'
import type { FeedUrlRow } from '../types.js'

// A row with no field its type does not name.
export type ExactRow<Row, Base> = Row & Record<Exclude<keyof Row, keyof Base>, never>

// The rows of a feed table as given, each key a literal type the table's methods take and each
// template a literal type its reads are typed from.
export const feedRows = <const Row extends FeedUrlRow>(
  rows: Array<ExactRow<Row, FeedUrlRow>>,
): Array<Row> => {
  return rows
}

// The rows of a page or site table as given, each key a literal type the table's methods take and
// each template a literal type its reads are typed from.
export const pageRows = <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
): Array<Row> => {
  return rows
}

// The rows of a player table as given, each key a literal type the table's methods take and each
// template a literal type its reads are typed from.
export const playerRows = <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
): Array<Row> => {
  return rows
}
