import type { UrlBuildOptions, UrlRow, UrlTable, UrlTableOptions, UrlValues } from 'urlmason'
import type { IconEntry, IconUrlRow, IconUrlTable } from '../types.js'
import type { ExactRow } from './rows.js'
import { defineTable } from './tables.js'

type UrlBuilds<Key extends string, Row> = Pick<UrlTable<Key, Row>, 'buildUrl' | 'buildUrls'>

type IconBuilds<Key extends string, Row> = Pick<
  IconUrlTable<Key, Row>,
  'buildUrl' | 'buildUrls' | 'getIconEntry'
>

type RowEntry<Uri> = Pick<IconEntry, 'pointers' | 'value'> & {
  uri: Uri
}

// Builds the rows of a key one at a time, in the order written, and returns what the first row
// that builds gives, with that row's pointers and value.
export const buildRowEntry = <Row extends UrlRow & Pick<IconUrlRow, 'pointers' | 'value'>, Uri>(
  rows: Array<Row>,
  key: string,
  build: (isRow: (candidate: Row) => boolean, row: Row) => Uri | undefined,
): RowEntry<Uri> | undefined => {
  for (const row of rows) {
    if (row.key !== key) {
      continue
    }

    const uri = build(
      (candidate) => candidate.main === row.main && candidate.variant === row.variant,
      row,
    )

    if (uri === undefined) {
      continue
    }

    const entry: RowEntry<Uri> = { uri }

    if (row.pointers) {
      entry.pointers = row.pointers
    }

    if (row.value) {
      entry.value = row.value
    }

    return entry
  }
}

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
  page: UrlBuilds<Key, Row>,
  rows: Array<Row>,
): IconBuilds<Key, Row> => {
  return {
    buildUrl: (key, values, options) => page.buildUrl(key, values, skipPlaceholders(options)),
    buildUrls: (key, values, options) => page.buildUrls(key, values, skipPlaceholders(options)),
    getIconEntry: (key, values, options) => {
      const { select, ...rest } = skipPlaceholders(options)
      const entry = buildRowEntry(rows, key, (isRow) => {
        return page.buildUrl(key, values, {
          ...rest,
          select: (row) => isRow(row) && (select?.(row) ?? true),
        })
      })

      if (!entry) {
        return
      }

      return { ...entry, key }
    },
  }
}

// One table of a platform's icon URLs, each row keyed by the entity it pictures. Rows are read in
// the order written, so a placeholder row sits above the image row that would also read it.
export const defineIconUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends IconUrlRow>(
  rows: Array<ExactRow<Row, IconUrlRow>>,
  options: UrlTableOptions = {},
): IconUrlTable<Row['key'], Row> => {
  const urls = defineTable<Row>(rows, {
    ...options,
    lenient: { slashRun: true, hostWww: true, ...options.lenient },
    isFallThrough: true,
  })

  return {
    ...urls,
    ...onBuilds(urls, urls.rows),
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

      return page && onBuilds(page, urls.rows)
    },
  }
}

export type IconBuildHooks = {
  // Respells the values of a build before its rows see them.
  values: (values: UrlValues, key: string) => UrlValues
}

// A table whose builds run through hooks, on the table and on the table of each site, for a value
// no row can say, as a letter taken from a name.
export const withIconBuildHooks = /* #__NO_SIDE_EFFECTS__ */ <
  Key extends string,
  Row extends IconUrlRow,
>(
  table: IconUrlTable<Key, Row>,
  hooks: IconBuildHooks,
): IconUrlTable<Key, Row> => {
  const onPage = (page: IconBuilds<Key, Row>): IconBuilds<Key, Row> => {
    return {
      buildUrl: (key, values, options) => {
        return page.buildUrl(key, hooks.values(values ?? {}, key), options)
      },
      buildUrls: (key, values, options) => {
        return page.buildUrls(key, hooks.values(values ?? {}, key), options)
      },
      getIconEntry: (key, values, options) => {
        return page.getIconEntry(key, hooks.values(values ?? {}, key), options)
      },
    }
  }

  const builds = onPage(table)

  return {
    ...table,
    ...builds,
    // A main URL writes a read value as a build does, so a name the hooks lowercase reads in any
    // case and is written once. A placeholder row writes no value, and a build skips it.
    getMainUrl: (url, options = {}) => {
      const match = table.readUrl(url, options)

      if (!match) {
        return
      }

      if (match.row.isPlaceholder) {
        return table.getMainUrl(url, options)
      }

      return builds.buildUrl(match.key as Key, match.values, {
        encoding: options.encoding,
        rawValues: match.rawValues,
        select: (row) => row.main === match.row.main,
      })
    },
    forSite: (url) => {
      const page = table.forSite(url)

      return page && onPage(page)
    },
  }
}
