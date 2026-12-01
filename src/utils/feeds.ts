import { defineTable, type UrlValues } from 'urlmason'
import type {
  AnyFeedUrlTable,
  FeedEntry,
  FeedFormat,
  FeedHint,
  FeedSpellings,
  FeedUrlRow,
  FeedUrlTable,
  Platform,
  PlatformTableOptions,
} from '../types.js'
import type { ExactRow } from './rows.js'

type FeedPage<Key extends string> = Pick<
  FeedUrlTable<Key>,
  'getFeedUrl' | 'getFeedEntry' | 'getFeedSpellings'
>

// One table of a platform's feed URLs, each row keyed by its kind. A hint is keyed
// `{platform}:{kind}`, as `dailymotion:playlist`.
/* @__NO_SIDE_EFFECTS__ */
export const defineFeedUrls = <const Row extends FeedUrlRow>(
  platform: string,
  rows: Array<ExactRow<Row, FeedUrlRow>>,
  options: PlatformTableOptions = {},
): FeedUrlTable<Row['key'], Row> => {
  type Key = Row['key']

  const urls = defineTable<Row>(rows, {
    ...options,
    lenient: { tenantWww: true, slashRun: true, ...options.lenient },
  })

  const composeHint = (key: string, format?: FeedFormat): FeedHint => {
    const hintKey = `${platform}:${key}`

    if (!format) {
      return { key: hintKey }
    }

    return { key: hintKey, format }
  }

  const selectRow = (format?: FeedFormat, variant?: string) => {
    if (!format && variant === undefined) {
      return
    }

    return (row: Row): boolean => {
      return (
        (!format || row.format === format) && (variant === undefined || row.variant === variant)
      )
    }
  }

  // The feed methods on a table or on the table of one page.
  const onPage = (page: Pick<typeof urls, 'buildUrl' | 'buildUrls'>): FeedPage<Key> => {
    return {
      getFeedUrl: (key, { values, format, variant } = {}) => {
        return page.buildUrl(key, values, { select: selectRow(format, variant) })
      },
      getFeedEntry: (key, { values, format, variant } = {}) => {
        const uri = page.buildUrl(key, values, { select: selectRow(format, variant) })

        if (!uri) {
          return
        }

        return { uri, hint: composeHint(key, format) }
      },
      getFeedSpellings: (key, { values, format, variant } = {}) => {
        const uris = page.buildUrls(key, values, { select: selectRow(format, variant) })

        if (uris.length === 0) {
          return
        }

        return { uri: uris.length === 1 ? uris[0] : uris, hint: composeHint(key, format) }
      },
    }
  }

  return {
    platform,
    rows: urls.rows,
    ...onPage(urls),
    getFeedHint: (url) => {
      const match = urls.readUrl(url)

      if (!match) {
        return
      }

      return composeHint(match.key, match.row.format)
    },
    getMainFeedUrl: urls.getMainUrl,
    readUrl: urls.readUrl,
    isOwnHost: urls.isOwnHost,
    forSite: (url) => {
      const page = urls.forSite(url)

      if (!page) {
        return
      }

      return onPage(page)
    },
  }
}

export type FeedBuildHooks = {
  // Respells the values of a build before its rows see them.
  values?: (values: UrlValues, key: string) => UrlValues
  // Respells each URL a build writes.
  url?: (url: string, key: string) => string
}

// A table whose builds run through hooks, on the table and on the table of each site, for a value
// or a spelling no row can say, as a name turned into a host label.
/* @__NO_SIDE_EFFECTS__ */
export const withFeedBuildHooks = <Key extends string, Row>(
  table: FeedUrlTable<Key, Row>,
  hooks: FeedBuildHooks,
): FeedUrlTable<Key, Row> => {
  const prepareValues = (key: string, values: UrlValues | undefined): UrlValues | undefined => {
    return hooks.values ? hooks.values(values ?? {}, key) : values
  }

  const respellUrl = (key: string, url: string): string => {
    return hooks.url ? hooks.url(url, key) : url
  }

  const respellEntry = (key: string, entry: FeedEntry | undefined): FeedEntry | undefined => {
    if (!entry) {
      return
    }

    return { ...entry, uri: respellUrl(key, entry.uri) }
  }

  const respellSpellings = (
    key: string,
    entry: FeedSpellings | undefined,
  ): FeedSpellings | undefined => {
    if (!entry) {
      return
    }

    const { uri } = entry

    return {
      ...entry,
      uri: Array.isArray(uri) ? uri.map((url) => respellUrl(key, url)) : respellUrl(key, uri),
    }
  }

  const onPage = (page: FeedPage<Key>): FeedPage<Key> => {
    return {
      getFeedUrl: (key, { values, format, variant } = {}) => {
        const url = page.getFeedUrl(key, { values: prepareValues(key, values), format, variant })

        return url === undefined ? undefined : respellUrl(key, url)
      },
      getFeedEntry: (key, { values, format, variant } = {}) => {
        return respellEntry(
          key,
          page.getFeedEntry(key, { values: prepareValues(key, values), format, variant }),
        )
      },
      getFeedSpellings: (key, { values, format, variant } = {}) => {
        const entry = page.getFeedSpellings(key, {
          values: prepareValues(key, values),
          format,
          variant,
        })

        return respellSpellings(key, entry)
      },
    }
  }

  return {
    ...table,
    ...onPage(table),
    getMainFeedUrl: (url) => {
      const mainUrl = table.getMainFeedUrl(url)
      const key = table.readUrl(url)?.key

      return mainUrl === undefined || key === undefined ? mainUrl : respellUrl(key, mainUrl)
    },
    forSite: (url) => {
      const page = table.forSite(url)

      if (!page) {
        return
      }

      return onPage(page)
    },
  }
}

// The main URL of a feed, from the first feed table that reads the URL.
export const getMainFeedUrlOfTables = (
  url: string,
  tables: Array<AnyFeedUrlTable>,
): string | undefined => {
  for (const table of tables) {
    if (table.readUrl(url)) {
      return table.getMainFeedUrl(url)
    }
  }
}

// The main URL of a feed, from the first platform whose feed table reads the URL.
export const getMainFeedUrl = (url: string, platforms: Array<Platform>): string | undefined => {
  return getMainFeedUrlOfTables(
    url,
    platforms.map((platform) => platform.feeds),
  )
}

// A URL of any page on the main host and scheme of its site, from the first platform whose sites
// read it.
export const getMainSiteUrl = (url: string, platforms: Array<Platform>): string | undefined => {
  for (const platform of platforms) {
    const mainUrl = platform.sites?.getMainUrl(url)

    if (mainUrl) {
      return mainUrl
    }
  }
}
