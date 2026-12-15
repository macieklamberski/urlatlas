import type { UrlRow } from 'urlmason'
import type { EmbedUrlRow, FaviconUrlRow, FeedUrlRow, IconUrlRow } from '../types.js'

// A row with no field its type does not name.
export type ExactRow<Row, Base> = Row & Record<Exclude<keyof Row, keyof Base>, never>

// The rows of a feed table as given, each key a literal type the table's methods take and each
// template a literal type its reads are typed from.
export const feedRows = /* #__NO_SIDE_EFFECTS__ */ <const Row extends FeedUrlRow>(
  rows: Array<ExactRow<Row, FeedUrlRow>>,
): Array<Row> => {
  return rows
}

// The rows of a page or site table as given, each key a literal type the table's methods
// take and each template a literal type its reads are typed from.
export const urlRows = /* #__NO_SIDE_EFFECTS__ */ <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
): Array<Row> => {
  return rows
}

// The rows of a favicon table as given, each key a role the table's methods take and each template
// a literal type its reads are typed from.
export const faviconRows = /* #__NO_SIDE_EFFECTS__ */ <const Row extends FaviconUrlRow>(
  rows: Array<ExactRow<Row, FaviconUrlRow>>,
): Array<Row> => {
  return rows
}

// The rows of an icons table as given, each key an entity the table's methods take and each
// template a literal type its reads are typed from.
export const iconRows = /* #__NO_SIDE_EFFECTS__ */ <const Row extends IconUrlRow>(
  rows: Array<ExactRow<Row, IconUrlRow>>,
): Array<Row> => {
  return rows
}

// The rows of an embeds table as given, each key a literal type the table's methods take and each
// template a literal type its reads are typed from.
export const embedRows = /* #__NO_SIDE_EFFECTS__ */ <const Row extends EmbedUrlRow>(
  rows: Array<ExactRow<Row, EmbedUrlRow>>,
): Array<Row> => {
  return rows
}
