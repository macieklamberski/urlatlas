import {
  coerceArray,
  filterQuery,
  isAnyOf,
  isString,
  omit,
  parseUrl,
  pick,
  setKey,
  t,
} from 'trousse'
import type {
  UrlBuildOptions,
  UrlMainOptions,
  UrlMatch,
  UrlReadOptions,
  UrlRow,
  UrlTableOptions,
  UrlValues,
  UrlWriteOptions,
} from 'urlmason'
import locales from '../locales.json' with { type: 'json' }
import type {
  EmbedItemRow,
  EmbedLinkRow,
  EmbedPageOptions,
  EmbedUrlRow,
  EmbedUrlTable,
} from '../types.js'
import type { ExactRow } from './rows.js'
import { defineTable } from './tables.js'
import { toCarriedRawValue } from './values.js'

// A match of an item row. A read inside a wrapper returns the item's row too, never the wrapper's.
const isItemMatch = <Key extends string, Row extends EmbedUrlRow>(
  match: UrlMatch<Key, Row>,
): match is UrlMatch<Key, EmbedItemRow<Row>> => {
  return !match.row.unwrap
}

const queryStartRegex = /[?#]/
const fixedOriginRegex = /^https:\/\/([^/?#{]+)/

// The alias a page or profile template reads on every host of its table: the template's path on
// `{host}`, when the template's own host is one the table lists. A build still writes the
// template's one host.
const getHostAliases = (
  template: string,
  isTableHost: (host: string) => boolean,
): Array<string> => {
  const origin = fixedOriginRegex.exec(template)

  if (!origin?.[1] || !isTableHost(origin[1])) {
    return []
  }

  return [`{scheme}://{host}${template.slice(origin[0].length)}`]
}

const placeholderRegex = /\{[/?&+]?([^{}*]+)\*?\}/g

const getPlaceholderNames = (template: string): Array<string> => {
  return [...template.matchAll(placeholderRegex)].flatMap((match) => match[1].split(','))
}

// The checks of a row for the names its page or profile templates write. A check on a name no
// template writes is an error in urlmason, and a player often reads more values than its page.
const getLinkChecks = (checks: UrlRow['checks'], templates: Array<string>): UrlRow['checks'] => {
  if (!checks) {
    return
  }

  return pick(checks, templates.flatMap(getPlaceholderNames))
}

// The options without the `valueCase` names no template of the rows writes, which throw. A row's
// page can write fewer values than its player.
const pickValueCase = (rows: Array<UrlRow>, options: UrlTableOptions): UrlTableOptions => {
  const templates = rows.flatMap((row) => [row.main, ...(row.aliases ?? [])])
  const names = templates.flatMap(getPlaceholderNames)
  const valueCase = options.lenient?.valueCase?.filter((name) => names.includes(name))

  return { ...options, lenient: { ...options.lenient, valueCase } }
}

// The path segments a row's templates write out, as `p` and `embed` of `/p/{id}/embed`.
const getRouteWords = (row: UrlRow): Array<string> => {
  const templates = [row.main, ...(row.aliases ?? [])]

  return templates.flatMap((template) => {
    const [base] = template.split(queryStartRegex)
    const [, , , ...segments] = base.split('/')

    return segments.filter((segment) => segment && !segment.includes('{'))
  })
}

const dotSegmentRegex = /^(?:\.|%2e){1,2}$/i

// Whether a value is a path segment a browser resolves away, which leaves the URL of another page.
// A build decodes `%2e` to a dot.
const hasDotSegment = (value: UrlValues[string]): boolean => {
  return coerceArray(value).some((segment) => isString(segment) && dotSegmentRegex.test(segment))
}

// A table whose builds keep the escapes of the URL a row names in `carriedUrl`.
const defineCarrierTable = <const Row extends EmbedUrlRow>(
  rows: Array<Row>,
  options: UrlTableOptions,
) => {
  const table = defineTable<Row>(rows, options)

  const withCarriedUrl = (
    key: Row['key'],
    values: UrlValues = {},
    buildOptions?: UrlBuildOptions<Row>,
  ): UrlBuildOptions<Row> | undefined => {
    const name = rows.find((row) => row.key === key)?.carriedUrl
    const value = name && values[name]

    if (!name || !isString(value)) {
      return buildOptions
    }

    const rawValues = { ...buildOptions?.rawValues, [name]: toCarriedRawValue(value) }

    return { ...buildOptions, rawValues }
  }

  const buildUrl: typeof table.buildUrl = (key, values, buildOptions) => {
    return table.buildUrl(key, values, withCarriedUrl(key, values, buildOptions))
  }

  const buildUrls: typeof table.buildUrls = (key, values, buildOptions) => {
    return table.buildUrls(key, values, withCarriedUrl(key, values, buildOptions))
  }

  return { ...table, buildUrl, buildUrls }
}

// The embed URLs of a provider's items. A row's `page` names the page of the item its player
// plays, and `getPageUrl` builds it from the values a player URL gives. The table reads a page as
// its row only when no player template reads the URL, so a page never outranks a row's own
// spellings, and rows that share a page build the first main URL their values fill. A row's
// `profile` names the profile of the author its item links, which `readProfileUrl` reads and
// `readUrl` never does: a profile plays nothing. `readPageUrl` reads a page alone, with the values
// it gives, so a page whose values fill no main URL still reads.
const defineItemUrls = <const Row extends EmbedUrlRow>(
  rows: Array<Row>,
  options: UrlTableOptions,
): EmbedUrlTable<Row['key'], Row> => {
  const rootRows: Array<UrlRow> = [{ key: 'root', main: '{scheme}://{host}/' }]
  const hostRoots = defineTable(rootRows, pickValueCase(rootRows, options))
  const isTableHost = (host: string): boolean => {
    return !!hostRoots.readUrl(`https://${host}/`)
  }

  const toLinkRows = (
    { key, checks }: Row,
    link: EmbedLinkRow | undefined,
  ): Array<UrlRow<Row['key']>> => {
    if (!link) {
      return []
    }

    const aliases = [...(link.aliases ?? []), ...getHostAliases(link.main, isTableHost)]

    return [
      { key, main: link.main, aliases, checks: getLinkChecks(checks, [link.main, ...aliases]) },
    ]
  }

  const pageRows = rows.flatMap((row) => toLinkRows(row, row.page))
  const profileRows = rows.flatMap((row) => toLinkRows(row, row.profile))
  const onePageRows = rows.filter(({ key, page }) => {
    return page && rows.every((row) => row.key !== key || row.page?.main === page.main)
  })
  const onePageKeys: Array<string> = onePageRows.map((row) => row.key)
  const pagePathNames: Record<string, Array<string>> = {}

  for (const { key, page } of rows) {
    if (!page) {
      continue
    }

    const [path] = page.main.split(queryStartRegex)
    const names = [...(pagePathNames[key] ?? []), ...getPlaceholderNames(path)]

    setKey(pagePathNames, key, names)
  }

  const table = defineCarrierTable<Row>(rows, options)
  const pages = defineTable(pageRows, pickValueCase(pageRows, options))
  const profiles = defineTable(profileRows, pickValueCase(profileRows, options))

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
      select: (row) => row.page?.main === page.row.main,
    })
  }

  const readRowUrl: typeof table.readUrl = (url, readOptions) => {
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

  const readUrl: EmbedUrlTable<Row['key'], Row>['readUrl'] = (url, readOptions) => {
    const read = readRowUrl(url, readOptions)

    if (!read || !isItemMatch(read)) {
      return
    }

    return read
  }

  const getMainUrl = (url: string, mainOptions: UrlMainOptions = {}): string | undefined => {
    return (
      table.getMainUrl(url, mainOptions) ??
      buildPageMainUrl(pages.readUrl(url, mainOptions), mainOptions)
    )
  }

  // A page template can take a route word of a player as a value, as `/p/{id}/{slug}/` takes the
  // `embed` of `/p/{id}/embed`. Such a URL is the player and no page.
  const readPageUrl: typeof pages.readUrl = (url, readOptions) => {
    const page = pages.readUrl(url, readOptions)
    const player = page && table.readUrl(url, readOptions)

    if (!player) {
      return page
    }

    const routeWords = getRouteWords(player.row)
    const playerValues: UrlValues = player.values
    const isPlayerRoute = Object.entries(page.values).some(([name, value]) => {
      return isString(value) && value !== playerValues[name] && isAnyOf(value, routeWords)
    })

    if (isPlayerRoute) {
      return
    }

    return page
  }

  const getPageUrl = (url: string, pageOptions?: EmbedPageOptions): string | undefined => {
    const read = readUrl(url, pageOptions)
    const page = read?.row.page?.main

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

  // The player's page. A key whose rows all name one page needs no player, and any other page is
  // the one of the row a read of the player takes.
  const buildPageUrl = (key: Row['key'], values: UrlValues = {}): string | undefined => {
    if (pagePathNames[key]?.some((name) => hasDotSegment(values[name]))) {
      return
    }

    if (onePageKeys.includes(key)) {
      return pages.buildUrl(key, values)
    }

    const playerUrl = table.buildUrl(key, values)

    return playerUrl && getPageUrl(playerUrl)
  }

  return {
    ...table,
    readUrl,
    getMainUrl,
    getPageUrl,
    buildPageUrl,
    readPageUrl,
    readProfileUrl: profiles.readUrl,
  }
}

const queryListRegex = /\{[?&]([^}]+)\}/g

// The names a template writes in its query.
const getQueryNames = (template: string): Array<string> => {
  return [...template.matchAll(queryListRegex)].flatMap((match) => match[1].split(','))
}

// The item's URL a wrapper holds, a relative one resolved against the wrapper row's `unwrapBase`.
const resolveItemUrl = (value: string, base: string | undefined): string | undefined => {
  if (!base || parseUrl(value)) {
    return value
  }

  return parseUrl(value, base)?.href
}

// One table of a provider's embed URLs. A row with `unwrap` names its item by the item's own URL
// in that query parameter: a read takes the value whole and reads it through the other rows, so
// each escape in the item's URL reads as it reads bare. A wrapper row listed first among its key's
// rows builds the key's main URL around the item's, and one listed after them only reads.
export const defineEmbedUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends EmbedUrlRow>(
  rows: Array<ExactRow<Row, EmbedUrlRow>>,
  tableOptions: UrlTableOptions = {},
): EmbedUrlTable<Row['key'], Row> => {
  const options = { ...tableOptions, lenient: { slashRun: true, ...tableOptions.lenient } }
  const itemRows: Array<Row> = []
  const wrapperRows: Array<Row> = []

  for (const row of rows) {
    if (!row.unwrap) {
      itemRows.push(row)
      continue
    }

    for (const template of [row.main, ...(row.aliases ?? [])]) {
      if (!getQueryNames(template).includes(row.unwrap)) {
        throw new Error(
          t(locales.errors.unwrapNameUnwritten, { key: row.key, name: row.unwrap, template }),
        )
      }
    }

    wrapperRows.push(row)
  }

  for (const row of wrapperRows) {
    if (!row.unwrap || itemRows.some((itemRow) => itemRow.key === row.key)) {
      continue
    }

    throw new Error(t(locales.errors.unwrapKeyItemless, { key: row.key, name: row.unwrap }))
  }

  const table = defineItemUrls<Row>(itemRows, options)

  if (wrapperRows.length === 0) {
    return table
  }

  const wrappers = defineTable<Row>(wrapperRows, options)

  // A table per wrapper row, so a read can try each wrapper whose template matches in turn.
  const wrapperTables = wrapperRows.map((row) => defineTable<Row>([row], options))

  // The wrapper row that builds a key's main URL, when it is the key's first row.
  const getBuildingWrapper = (key: string): Row | undefined => {
    const row = rows.find((candidate) => candidate.key === key)

    if (!row?.unwrap) {
      return
    }

    return row
  }

  // A key's item URL without the query names its building wrapper writes. The item's row builds
  // from all its values, as a private item's row needs its token, and the wrapper carries them.
  const omitWrapperQuery = (key: string, itemUrl: string): string => {
    const wrapper = getBuildingWrapper(key)
    const url = parseUrl(itemUrl)

    if (!wrapper || !url) {
      return itemUrl
    }

    const names = getQueryNames(wrapper.main)
    const [base] = itemUrl.split(queryStartRegex)
    const query = filterQuery(url, (name) => !names.includes(name))

    return `${base}${query}${url.hash}`
  }

  // The item's URL the first matching wrapper holds whose item the item's rows read.
  const unwrapUrl = (url: string, readOptions?: UrlReadOptions) => {
    for (const wrapperTable of wrapperTables) {
      const wrapper = wrapperTable.readUrl(url, readOptions)
      const name = wrapper?.row.unwrap
      const wrapperValues: UrlValues = wrapper?.values ?? {}
      const value = name ? wrapperValues[name] : undefined
      const itemUrl = isString(value) ? resolveItemUrl(value, wrapper?.row.unwrapBase) : undefined
      const read = isString(itemUrl) ? table.readUrl(itemUrl, readOptions) : undefined

      if (!wrapper || !name || !isString(itemUrl) || !read) {
        continue
      }

      return { wrapper, wrapperValues, name, itemUrl, read }
    }
  }

  // A read inside a wrapper, with the wrapper's own values beside the item's.
  const readNestedUrl = (url: string, readOptions?: UrlReadOptions) => {
    const unwrapped = unwrapUrl(url, readOptions)

    if (!unwrapped) {
      return
    }

    const { wrapper, wrapperValues, name, read } = unwrapped
    const isBuildingWrapper = getBuildingWrapper(read.key)?.main === wrapper.row.main

    return {
      ...read,
      values: { ...omit(wrapperValues, [name]), ...read.values },
      rawValues: { ...omit(wrapper.rawValues ?? {}, [name]), ...read.rawValues },
      isAliasMatch: !isBuildingWrapper || wrapper.isAliasMatch || read.isAliasMatch,
      isLenientMatch: wrapper.isLenientMatch || read.isLenientMatch,
    }
  }

  // A read inside a wrapper, or a bare read of a key a wrapper builds, is exact only as the main
  // URL the table writes for it, and a bare item URL of such a key is an alias of that main URL.
  const readUrl: typeof table.readUrl = (url, readOptions) => {
    const nestedRead = readNestedUrl(url, readOptions)
    const read = nestedRead ?? table.readUrl(url, readOptions)

    if (!read || (!nestedRead && !getBuildingWrapper(read.key))) {
      return read
    }

    return {
      ...read,
      isAliasMatch: nestedRead?.isAliasMatch ?? true,
      isExactMatch: getMainUrl(url, readOptions) === url,
    }
  }

  const wrapUrl = (
    key: Row['key'],
    values: UrlValues | undefined,
    itemUrl: string,
    buildOptions?: UrlBuildOptions<Row>,
  ): string | undefined => {
    const wrapper = getBuildingWrapper(key)

    if (!wrapper?.unwrap) {
      return itemUrl
    }

    return wrappers.buildUrl(
      key,
      { ...values, [wrapper.unwrap]: itemUrl },
      {
        encoding: buildOptions?.encoding,
        rawValues: {
          ...buildOptions?.rawValues,
          [wrapper.unwrap]: toCarriedRawValue(itemUrl),
        },
        select: (row) => row.main === wrapper.main,
      },
    )
  }

  const buildUrl: typeof table.buildUrl = (key, values, buildOptions) => {
    const itemUrl = table.buildUrl(key, values, buildOptions)

    if (!itemUrl) {
      return
    }

    return wrapUrl(key, values, omitWrapperQuery(key, itemUrl), buildOptions)
  }

  const buildUrls: typeof table.buildUrls = (key, values, buildOptions) => {
    const itemUrls = table.buildUrls(key, values, buildOptions).map((itemUrl) => {
      return omitWrapperQuery(key, itemUrl)
    })

    return [...new Set(itemUrls)].flatMap((itemUrl) => {
      return wrapUrl(key, values, itemUrl, buildOptions) ?? []
    })
  }

  // A read inside a wrapper, or of a key a wrapper builds, builds its main URL from the values it
  // took, so a query of the item's URL that no row reads stays out of the main URL.
  const getMainUrl = (url: string, mainOptions: UrlMainOptions = {}): string | undefined => {
    const nestedRead = readNestedUrl(url, mainOptions)
    const read = nestedRead ?? table.readUrl(url, mainOptions)

    if (!read || (!nestedRead && !getBuildingWrapper(read.key))) {
      return table.getMainUrl(url, mainOptions)
    }

    const mainUrl = buildUrl(read.key, read.values, {
      encoding: mainOptions.encoding,
      rawValues: read.rawValues,
      select: (row) => row.main === read.row.main,
    })

    // The player's own fragment, as a start time, stays on the main URL wherever the table keeps
    // one.
    const fragment = nestedRead && options.isFragmentKept !== false ? parseUrl(url)?.hash : ''

    return mainUrl && fragment && !mainUrl.includes('#') ? `${mainUrl}${fragment}` : mainUrl
  }

  const getPageUrl = (url: string, pageOptions?: EmbedPageOptions): string | undefined => {
    return table.getPageUrl(unwrapUrl(url, pageOptions)?.itemUrl ?? url, pageOptions)
  }

  const isOwnHost = (url: string): boolean => {
    return table.isOwnHost(url) || wrappers.isOwnHost(url)
  }

  return { ...table, rows, readUrl, buildUrl, buildUrls, getMainUrl, getPageUrl, isOwnHost }
}

// A table with some of its methods replaced by the provider's own, for a read or a rewrite no row
// can say.
export const withEmbedMethods = /* #__NO_SIDE_EFFECTS__ */ <Key extends string, Row>(
  table: EmbedUrlTable<Key, Row>,
  methods: Partial<EmbedUrlTable<Key, Row>>,
): EmbedUrlTable<Key, Row> => {
  return { ...table, ...methods }
}
