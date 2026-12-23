import { decodeFormPart, parseUrl } from 'trousse'
import type { UrlRawValues, UrlValues } from 'urlmason'
import type {
  FeedBuildOptions,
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
import { defineTable } from './tables.js'

type FeedPage<Key extends string> = Pick<
  FeedUrlTable<Key>,
  'getFeedUrl' | 'getFeedEntry' | 'getFeedSpellings'
>

// `queryParams` matches the name of every query parameter that changes a feed of the table, one a
// row writes included. A main URL drops any other, since it can be a private token.
export type FeedTableOptions = PlatformTableOptions & {
  queryParams?: RegExp
}

// A `;` or an escaped `&` separates parameters too where a `name=` follows it, as in
// `state=opened;feed_token=abc`. The `;` of an `&amp;` does not.
const pairSeparatorRegex = /&|(?:(?<!&amp);|%(?:25)*26)(?=[^&;=]{1,64}?(?:=|%(?:25)*3d))/i
// An `&` of a link's markup, which leaves `amp;` before the next name.
const ampersandEntityRegex = /^(?:amp;)+/i

const keepQueryParams = (url: string, queryParams: RegExp): string => {
  const parsedUrl = parseUrl(url)

  if (!parsedUrl?.search) {
    return url
  }

  const pairs = parsedUrl.search.slice(1).split(pairSeparatorRegex)
  const keptPairs = pairs.filter((pair) => {
    const [name] = pair.split('=')

    return queryParams.test(decodeFormPart(name).replace(ampersandEntityRegex, ''))
  })

  if (keptPairs.length === pairs.length) {
    return url
  }

  parsedUrl.search = keptPairs.join('&').replace(ampersandEntityRegex, '')

  return parsedUrl.href
}

// One table of a platform's feed URLs, each row keyed by its kind. A hint is keyed
// `{platform}:{kind}`, as `dailymotion:playlist`.
export const defineFeedUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends FeedUrlRow>(
  platform: string,
  rows: Array<ExactRow<Row, FeedUrlRow>>,
  { queryParams, ...options }: FeedTableOptions = {},
): FeedUrlTable<Row['key'], Row> => {
  type Key = Row['key']

  const urls = defineTable<Row>(rows, {
    ...options,
    lenient: { slashRun: true, hostWww: true, ...options.lenient },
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
      getFeedUrl: (key, { values, rawValues, format, variant } = {}) => {
        return page.buildUrl(key, values, { rawValues, select: selectRow(format, variant) })
      },
      getFeedEntry: (key, { values, rawValues, format, variant } = {}) => {
        const uri = page.buildUrl(key, values, { rawValues, select: selectRow(format, variant) })

        if (!uri) {
          return
        }

        return { uri, hint: composeHint(key, format) }
      },
      getFeedSpellings: (key, { values, rawValues, format, variant } = {}) => {
        const uris = page.buildUrls(key, values, { rawValues, select: selectRow(format, variant) })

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
    getFeedHint: (url, readOptions) => {
      const match = urls.readUrl(url, readOptions)

      if (!match) {
        return
      }

      return composeHint(match.key, match.row.format)
    },
    getMainFeedUrl: (url, mainOptions) => {
      const mainUrl = urls.getMainUrl(url, mainOptions)

      return mainUrl && queryParams ? keepQueryParams(mainUrl, queryParams) : mainUrl
    },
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
  // Respells the values of a build before its rows see them. Without values the build writes
  // nothing, also on the table of a site, which fills the scheme and host itself.
  values?: (values: UrlValues, key: string) => UrlValues | undefined
  // Respells the raw values of a build as its values hook does, since a raw value pairs with its
  // value by name and by list position.
  rawValues?: (rawValues: UrlRawValues, key: string) => UrlRawValues
  // Respells each URL a build writes.
  url?: (url: string, key: string) => string
}

// A table whose builds run through hooks, on the table and on the table of each site, for a value
// or a spelling no row can say, as a name turned into a host label.
export const withFeedBuildHooks = /* #__NO_SIDE_EFFECTS__ */ <Key extends string, Row>(
  table: FeedUrlTable<Key, Row>,
  hooks: FeedBuildHooks,
): FeedUrlTable<Key, Row> => {
  // The options of a build, with the values and raw values through their hooks, or nothing where
  // the values hook gives no values.
  const prepareOptions = (
    key: string,
    { values, rawValues, format, variant }: FeedBuildOptions = {},
  ): FeedBuildOptions | undefined => {
    const preparedValues = hooks.values ? hooks.values(values ?? {}, key) : values

    if (hooks.values && !preparedValues) {
      return
    }

    const preparedRawValues =
      hooks.rawValues && rawValues ? hooks.rawValues(rawValues, key) : rawValues

    return { values: preparedValues, rawValues: preparedRawValues, format, variant }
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
      getFeedUrl: (key, options) => {
        const buildOptions = prepareOptions(key, options)

        if (!buildOptions) {
          return
        }

        const url = page.getFeedUrl(key, buildOptions)

        return url === undefined ? undefined : respellUrl(key, url)
      },
      getFeedEntry: (key, options) => {
        const buildOptions = prepareOptions(key, options)

        if (!buildOptions) {
          return
        }

        return respellEntry(key, page.getFeedEntry(key, buildOptions))
      },
      getFeedSpellings: (key, options) => {
        const buildOptions = prepareOptions(key, options)

        if (!buildOptions) {
          return
        }

        return respellSpellings(key, page.getFeedSpellings(key, buildOptions))
      },
    }
  }

  return {
    ...table,
    ...onPage(table),
    getMainFeedUrl: (url, mainOptions) => {
      const mainUrl = table.getMainFeedUrl(url, mainOptions)
      const key = table.readUrl(url, mainOptions)?.key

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

// The main URL of a feed, from the first platform whose table reads the URL.
export const getMainFeedUrl = (url: string, platforms: Array<Platform>): string | undefined => {
  for (const platform of platforms) {
    if (platform.feeds.readUrl(url)) {
      return platform.feeds.getMainFeedUrl(url)
    }
  }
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
