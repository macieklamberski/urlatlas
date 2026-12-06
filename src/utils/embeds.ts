import { defineTable, type UrlReadOptions, type UrlTableOptions } from 'urlmason'
import type { EmbedUrlRow, EmbedUrlTable } from '../types.js'
import type { ExactRow } from './rows.js'

// One table of a provider's embed URLs. A row's `page` names the page of the item its player
// plays: the table reads that page as one more spelling of the row, and `getPageUrl` builds it
// from the values a player URL gives.
export const defineEmbedUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends EmbedUrlRow>(
  rows: Array<ExactRow<Row, EmbedUrlRow>>,
  options: UrlTableOptions = {},
): EmbedUrlTable<Row['key'], Row> => {
  const readRows = rows.map((row) => {
    return row.page ? { ...row, aliases: [...(row.aliases ?? []), row.page] } : row
  })
  const pageRows = rows.flatMap((row) => {
    return row.page ? [{ key: row.key, main: row.page }] : []
  })

  const table = defineTable<Row>(readRows, options)
  const pages = defineTable(pageRows, options)

  const getPageUrl = (url: string, readOptions?: UrlReadOptions): string | undefined => {
    const read = table.readUrl(url, readOptions)
    const page = read?.row.page

    if (!read || !page) {
      return
    }

    return pages.buildUrl(read.key, read.values, {
      rawValues: read.rawValues,
      select: (row) => row.main === page,
    })
  }

  return { ...table, getPageUrl }
}
