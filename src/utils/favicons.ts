import { isPresent } from 'trousse'
import { defineTable, type UrlValues } from 'urlmason'
import type {
  AnyFaviconUrlTable,
  FaviconBuildOptions,
  FaviconEntry,
  FaviconKey,
  FaviconUrlRow,
  FaviconUrlTable,
  Platform,
  PlatformTableOptions,
} from '../types.js'
import type { ExactRow } from './rows.js'

type FaviconPage<Key extends FaviconKey> = Pick<
  FaviconUrlTable<Key>,
  'getFaviconUrl' | 'getFaviconEntry' | 'getFaviconSpellings'
>

type BuiltSpellings = Omit<FaviconEntry, 'uri'> & {
  uri: Array<string>
}

// One table of a platform's favicon and avatar URLs, each row keyed by its role. Rows are read in
// the order written, so a placeholder row sits above the icon row that would also read it.
export const defineFaviconUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends FaviconUrlRow>(
  platform: string,
  rows: Array<ExactRow<Row, FaviconUrlRow>>,
  options: PlatformTableOptions = {},
): FaviconUrlTable<Row['key'], Row> => {
  type Key = Row['key']

  const urls = defineTable<Row>(rows, {
    ...options,
    lenient: { slashRun: true, hostWww: true, ...options.lenient },
    isFallThrough: true,
  })

  // The favicon methods on a table or on the table of one site. A build takes the first row of the
  // key and variant its values fill, and the entry carries that row's pointers and value.
  const onPage = (page: Pick<typeof urls, 'buildUrls'>): FaviconPage<Key> => {
    const buildSpellings = (
      key: Key,
      { values, rawValues, variant }: FaviconBuildOptions = {},
    ): BuiltSpellings | undefined => {
      for (const row of urls.rows) {
        if (row.key !== key || (variant !== undefined && row.variant !== variant)) {
          continue
        }

        const uris = page.buildUrls(key, values, {
          rawValues,
          select: (candidate) => candidate.main === row.main && candidate.variant === row.variant,
        })

        if (uris.length === 0) {
          continue
        }

        const built: BuiltSpellings = { uri: uris, key }

        if (row.pointers) {
          built.pointers = row.pointers
        }

        if (row.value) {
          built.value = row.value
        }

        return built
      }
    }

    return {
      getFaviconUrl: (key, options) => {
        return buildSpellings(key, options)?.uri[0]
      },
      getFaviconEntry: (key, options) => {
        const spellings = buildSpellings(key, options)

        if (!spellings) {
          return
        }

        return { ...spellings, uri: spellings.uri[0] }
      },
      getFaviconSpellings: (key, options) => {
        const spellings = buildSpellings(key, options)

        if (!spellings) {
          return
        }

        return { ...spellings, uri: spellings.uri.length === 1 ? spellings.uri[0] : spellings.uri }
      },
    }
  }

  return {
    platform,
    rows: urls.rows,
    ...onPage(urls),
    // Read then build: the main URL writes the values it names and drops the rest, so another size
    // or crop of the same image becomes the one the main URL writes.
    getMainFaviconUrl: (url) => {
      const match = urls.readUrl(url)

      if (match?.key !== 'icon') {
        return
      }

      return urls.buildUrl(match.key, match.values, {
        rawValues: match.rawValues,
        select: (row) => row.main === match.row.main,
      })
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

export type FaviconBuildHooks = {
  // Respells the values of a build before its rows see them.
  values: (values: UrlValues, key: string) => UrlValues
}

// A table whose builds run through hooks, on the table and on the table of each site, for a value
// no row can say, as a letter taken from a name.
export const withFaviconBuildHooks = <Key extends FaviconKey, Row>(
  table: FaviconUrlTable<Key, Row>,
  hooks: FaviconBuildHooks,
): FaviconUrlTable<Key, Row> => {
  const onPage = (page: FaviconPage<Key>): FaviconPage<Key> => {
    return {
      getFaviconUrl: (key, { values, variant } = {}) => {
        return page.getFaviconUrl(key, { values: hooks.values(values ?? {}, key), variant })
      },
      getFaviconEntry: (key, { values, variant } = {}) => {
        return page.getFaviconEntry(key, { values: hooks.values(values ?? {}, key), variant })
      },
      getFaviconSpellings: (key, { values, variant } = {}) => {
        return page.getFaviconSpellings(key, { values: hooks.values(values ?? {}, key), variant })
      },
    }
  }

  return {
    ...table,
    ...onPage(table),
    forSite: (url) => {
      const page = table.forSite(url)

      if (!page) {
        return
      }

      return onPage(page)
    },
  }
}

// The main URL of an image, from the first favicon table that reads the URL.
export const getMainFaviconUrlOfTables = (
  url: string,
  tables: Array<AnyFaviconUrlTable>,
): string | undefined => {
  for (const table of tables) {
    if (table.readUrl(url)) {
      return table.getMainFaviconUrl(url)
    }
  }
}

// The main URL of an image, from the first platform whose favicon table reads the URL.
export const getMainFaviconUrl = (url: string, platforms: Array<Platform>): string | undefined => {
  return getMainFaviconUrlOfTables(
    url,
    platforms.map((platform) => platform.favicons).filter(isPresent),
  )
}
