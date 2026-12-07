import {
  defineTable,
  type UrlMainOptions,
  type UrlRow,
  type UrlTableOptions,
  type UrlWriteOptions,
} from 'urlmason'
import type { EmbedPageOptions, EmbedUrlRow, EmbedUrlTable } from '../types.js'
import type { ExactRow } from './rows.js'

// One table of a provider's embed URLs. A row's `page` names the page of the item its player
// plays, and `getPageUrl` builds it from the values a player URL gives. The table reads a page as
// its row only when no player template reads the URL, so a page never outranks a row's own
// spellings, and rows that share a page build the first main URL their values fill. A row's
// `profile` names the profile of the author its item links, which `readProfileUrl` reads and
// `readUrl` never does: a profile plays nothing.
export const defineEmbedUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends EmbedUrlRow>(
  rows: Array<ExactRow<Row, EmbedUrlRow>>,
  options: UrlTableOptions = {},
): EmbedUrlTable<Row['key'], Row> => {
  const pageRows = rows.flatMap((row) => {
    return row.page ? [{ key: row.key, main: row.page }] : []
  })

  const profileRows = rows.flatMap((row): Array<UrlRow<Row['key']>> => {
    return row.profile ? [{ key: row.key, main: row.profile }] : []
  })

  const table = defineTable<Row>(rows, options)
  const pages = defineTable(pageRows, options)
  const profiles = defineTable(profileRows, options)

  // The main URL of the row whose page a read is, the first row sharing that page whose values
  // fill its main URL.
  const buildPageMainUrl = (
    page: ReturnType<typeof pages.readUrl>,
    writeOptions?: UrlWriteOptions,
  ): string | undefined => {
    if (!page) {
      return
    }

    return table.buildUrl(page.key, page.values, {
      ...writeOptions,
      rawValues: page.rawValues,
      select: (row) => row.page === page.row.main,
    })
  }

  const readUrl: typeof table.readUrl = (url, readOptions) => {
    const read = table.readUrl(url, readOptions)

    if (read) {
      return read
    }

    const page = pages.readUrl(url, readOptions)
    const mainUrl = buildPageMainUrl(page)
    const mainRead = mainUrl && table.readUrl(mainUrl, readOptions)

    if (!page || !mainRead) {
      return
    }

    return {
      ...mainRead,
      isAliasMatch: true,
      isExactMatch: false,
      isLenientMatch: page.isLenientMatch,
    }
  }

  const getMainUrl = (url: string, mainOptions: UrlMainOptions = {}): string | undefined => {
    return (
      table.getMainUrl(url, mainOptions) ??
      buildPageMainUrl(pages.readUrl(url, mainOptions), mainOptions)
    )
  }

  const getPageUrl = (url: string, pageOptions?: EmbedPageOptions): string | undefined => {
    const read = readUrl(url, pageOptions)
    const page = read?.row.page

    if (!read || !page) {
      return
    }

    // A value the player URL carries wins over one the caller passes.
    const values = { ...pageOptions?.values, ...read.values }

    return pages.buildUrl(read.key, values, {
      rawValues: read.rawValues,
      select: (row) => row.main === page,
    })
  }

  return { ...table, readUrl, getMainUrl, getPageUrl, readProfileUrl: profiles.readUrl }
}

// A table with some of its methods replaced by the provider's own, for a read or a rewrite no row
// can say.
export const withEmbedMethods = /* #__NO_SIDE_EFFECTS__ */ <Key extends string, Row>(
  table: EmbedUrlTable<Key, Row>,
  methods: Partial<EmbedUrlTable<Key, Row>>,
): EmbedUrlTable<Key, Row> => {
  return { ...table, ...methods }
}
