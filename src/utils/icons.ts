import type { UrlBuildOptions, UrlTable, UrlTableOptions, UrlValues } from 'urlmason'
import type { IconUrlRow } from '../types.js'
import type { ExactRow } from './rows.js'
import { defineTable } from './tables.js'

type IconBuilds<Key extends string, Row> = Pick<UrlTable<Key, Row>, 'buildUrl' | 'buildUrls'>

// A build skips a placeholder row, besides the rows the caller's own `select` leaves out.
const skipPlaceholders = <Row extends IconUrlRow>(
  options: UrlBuildOptions<Row> = {},
): UrlBuildOptions<Row> => {
  return {
    ...options,
    select: (row) => !row.isPlaceholder && (options.select?.(row) ?? true),
  }
}

const onBuilds = <Key extends string, Row extends IconUrlRow>(
  page: IconBuilds<Key, Row>,
): IconBuilds<Key, Row> => {
  return {
    buildUrl: (key, values, options) => page.buildUrl(key, values, skipPlaceholders(options)),
    buildUrls: (key, values, options) => page.buildUrls(key, values, skipPlaceholders(options)),
  }
}

// One table of a platform's icon URLs, each row keyed by the entity it pictures. Rows are read in
// the order written, so a placeholder row sits above the image row that would also read it.
export const defineIconUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends IconUrlRow>(
  rows: Array<ExactRow<Row, IconUrlRow>>,
  options: UrlTableOptions = {},
): UrlTable<Row['key'], Row> => {
  const urls = defineTable<Row>(rows, {
    ...options,
    lenient: { slashRun: true, hostWww: true, ...options.lenient },
    isFallThrough: true,
  })

  return {
    ...urls,
    ...onBuilds(urls),
    // Read then build on the row that read: the main URL writes the values it names and drops the
    // rest, so another size or crop of the same image becomes the one the main URL writes.
    getMainUrl: (url, options = {}) => {
      const match = urls.readUrl(url, options)

      if (!match) {
        return
      }

      return urls.buildUrl(match.key, match.values, {
        encoding: options.encoding,
        rawValues: match.rawValues,
        select: (row) => row.main === match.row.main,
      })
    },
    forSite: (url) => {
      const page = urls.forSite(url)

      return page && onBuilds(page)
    },
  }
}

export type IconBuildHooks = {
  // Respells the values of a build before its rows see them.
  values: (values: UrlValues, key: string) => UrlValues
}

// A table whose builds run through hooks, on the table and on the table of each site, for a value
// no row can say, as a letter taken from a name.
export const withIconBuildHooks = /* #__NO_SIDE_EFFECTS__ */ <Key extends string, Row>(
  table: UrlTable<Key, Row>,
  hooks: IconBuildHooks,
): UrlTable<Key, Row> => {
  const onPage = (page: IconBuilds<Key, Row>): IconBuilds<Key, Row> => {
    return {
      buildUrl: (key, values, options) => {
        return page.buildUrl(key, hooks.values(values ?? {}, key), options)
      },
      buildUrls: (key, values, options) => {
        return page.buildUrls(key, hooks.values(values ?? {}, key), options)
      },
    }
  }

  return {
    ...table,
    ...onPage(table),
    forSite: (url) => {
      const page = table.forSite(url)

      return page && onPage(page)
    },
  }
}
