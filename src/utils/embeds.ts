import { isString, omit } from 'trousse'
import {
  defineTable,
  type UrlBuildOptions,
  type UrlMainOptions,
  type UrlReadOptions,
  type UrlRow,
  type UrlTableOptions,
  type UrlValues,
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

const queryListRegex = /\{[?&]([^}]+)\}/g

// The embeds of a provider whose player names the item by the item's own URL, in the query
// parameter `param` of a wrapper row.
export type NestedEmbedUrls<Row extends EmbedUrlRow> = {
  param: string
  // A wrapper keyed by an embed key is that key's player. A wrapper under any other key only reads.
  wrappers: Array<UrlRow>
  // The item's own URLs, read bare and inside a wrapper.
  embeds: Array<ExactRow<Row, EmbedUrlRow>>
  options?: UrlTableOptions
}

// One table of a provider's embed URLs whose player holds the item's URL in a query value. A read
// takes that value whole and reads it through the item's rows, so each escape inside the item's
// URL reads as it reads bare. A build and a main URL of a key with a wrapper place the item's main
// URL in the wrapper's `param`, with the values the wrapper's own query writes.
export const defineNestedEmbedUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends EmbedUrlRow>(
  nested: NestedEmbedUrls<Row>,
): EmbedUrlTable<Row['key'], Row> => {
  const { param, options } = nested
  const table = defineEmbedUrls<Row>(nested.embeds, options)
  const wrappers = defineTable(nested.wrappers, options)

  const isWrapped = (key: string): boolean => {
    return wrappers.rows.some((row) => row.key === key)
  }

  // The names a key's wrapper writes in its own query, which stay out of the item's URL.
  const getWrapperNames = (key: string): Array<string> => {
    const main = wrappers.rows.find((row) => row.key === key)?.main ?? ''

    return [...main.matchAll(queryListRegex)].flatMap((match) => match[1].split(','))
  }

  // The item's URL a wrapper holds, when the item's rows read it.
  const unwrapUrl = (url: string, readOptions?: UrlReadOptions) => {
    const wrapper = wrappers.readUrl(url, readOptions)
    const itemUrl = wrapper?.values[param]
    const read = isString(itemUrl) ? table.readUrl(itemUrl, readOptions) : undefined

    if (!wrapper || !isString(itemUrl) || !read) {
      return
    }

    return { wrapper, itemUrl, read }
  }

  // A read inside a wrapper, with the wrapper's own values beside the item's.
  const readNestedUrl = (url: string, readOptions?: UrlReadOptions) => {
    const unwrapped = unwrapUrl(url, readOptions)

    if (!unwrapped) {
      return
    }

    const { wrapper, read } = unwrapped

    return {
      ...read,
      values: { ...omit(wrapper.values, [param]), ...read.values },
      rawValues: { ...omit(wrapper.rawValues ?? {}, [param]), ...read.rawValues },
      isLenientMatch: wrapper.isLenientMatch || read.isLenientMatch,
    }
  }

  const readUrl: typeof table.readUrl = (url, readOptions) => {
    return readNestedUrl(url, readOptions) ?? table.readUrl(url, readOptions)
  }

  const wrapUrl = (
    key: Row['key'],
    values: UrlValues | undefined,
    itemUrl: string,
    buildOptions?: UrlBuildOptions<Row>,
  ): string | undefined => {
    if (!isWrapped(key)) {
      return itemUrl
    }

    return wrappers.buildUrl(
      key,
      { ...values, [param]: itemUrl },
      { encoding: buildOptions?.encoding, rawValues: buildOptions?.rawValues },
    )
  }

  const buildUrl: typeof table.buildUrl = (key, values, buildOptions) => {
    const itemValues = isWrapped(key) ? omit(values ?? {}, getWrapperNames(key)) : values
    const itemUrl = table.buildUrl(key, itemValues, buildOptions)

    if (!itemUrl) {
      return
    }

    return wrapUrl(key, values, itemUrl, buildOptions)
  }

  const buildUrls: typeof table.buildUrls = (key, values, buildOptions) => {
    const itemValues = isWrapped(key) ? omit(values ?? {}, getWrapperNames(key)) : values

    return table.buildUrls(key, itemValues, buildOptions).flatMap((itemUrl) => {
      return wrapUrl(key, values, itemUrl, buildOptions) ?? []
    })
  }

  // A read inside a wrapper, or of a key with a wrapper, builds its main URL from the values it
  // took, so a query of the item's URL that no row reads stays out of the main URL.
  const getMainUrl = (url: string, mainOptions: UrlMainOptions = {}): string | undefined => {
    const nestedRead = readNestedUrl(url, mainOptions)
    const read = nestedRead ?? table.readUrl(url, mainOptions)

    if (!read || (!nestedRead && !isWrapped(read.key))) {
      return table.getMainUrl(url, mainOptions)
    }

    return buildUrl(read.key, read.values, {
      encoding: mainOptions.encoding,
      rawValues: read.rawValues,
      select: (row) => row.main === read.row.main,
    })
  }

  const getPageUrl = (url: string, pageOptions?: EmbedPageOptions): string | undefined => {
    return table.getPageUrl(unwrapUrl(url, pageOptions)?.itemUrl ?? url, pageOptions)
  }

  const isOwnHost = (url: string): boolean => {
    return table.isOwnHost(url) || wrappers.isOwnHost(url)
  }

  return { ...table, readUrl, buildUrl, buildUrls, getMainUrl, getPageUrl, isOwnHost }
}

// A table with some of its methods replaced by the provider's own, for a read or a rewrite no row
// can say.
export const withEmbedMethods = /* #__NO_SIDE_EFFECTS__ */ <Key extends string, Row>(
  table: EmbedUrlTable<Key, Row>,
  methods: Partial<EmbedUrlTable<Key, Row>>,
): EmbedUrlTable<Key, Row> => {
  return { ...table, ...methods }
}
