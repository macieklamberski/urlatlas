import { describe, expect, it } from 'bun:test'
import { isString } from 'trousse'
import { defineTable, type UrlRow, type UrlTable, type UrlValues } from 'urlmason'
import { defaultPlatforms } from './defaults.js'
import * as audios from './exports/audios.js'
import * as embeds from './exports/embeds.js'
import * as favicons from './exports/favicons.js'
import * as files from './exports/files.js'
import * as icons from './exports/icons.js'
import * as images from './exports/images.js'
import * as thumbnails from './exports/thumbnails.js'
import * as videos from './exports/videos.js'
import * as platforms from './platforms.js'
import type { FeedUrlRow, Platform } from './types.js'

const placeholderRegex = /\{[/+]?(\w+)\*?\}/g
// A host of several labels whose last label is a placeholder, as `api.{domain}`.
const tenantDomainRegex = /^[^:]+:\/\/[^/?#]+\.\{(\w+)\}/

const valuesPassingChecks: UrlValues = {
  id: '42',
  userId: '42',
  playlistId: '42',
  appId: '42',
  clanId: '42',
  locale: 'en',
  language: 'en',
  edgeJournal: '-alice-',
}

const getClaimedHost = ({ hosts }: Platform): string => {
  const exactHost = hosts?.exact?.find(isString)
  const tenantDomain = hosts?.tenant?.find(isString)

  if (exactHost) {
    return exactHost
  }

  if (tenantDomain) {
    return `alice.${tenantDomain}`
  }

  return 'example.com'
}

// A row that checks its host, such as Seesaa's stablo.jp rows, is built on a tenant it accepts.
const getRowHost = (platform: Platform, row: FeedUrlRow): string => {
  const hostCheck = row.checks?.host

  if (!(hostCheck instanceof RegExp)) {
    return getClaimedHost(platform)
  }

  const tenantHosts = (platform.hosts?.tenant ?? []).filter(isString).map((tenant) => {
    return `alice.${tenant}`
  })

  return tenantHosts.find((host) => hostCheck.test(host)) ?? getClaimedHost(platform)
}

type BuiltRow = {
  table: UrlTable<string, FeedUrlRow>
  value: string
}

const buildOnOneRowTable = (platform: Platform, row: FeedUrlRow): BuiltRow => {
  const host = getRowHost(platform, row)
  // The base is empty on a host the table lists.
  const names = [...row.main.matchAll(placeholderRegex)]
    .map(([, name]) => name)
    .filter((name) => name !== 'base')
  // A row whose last host label is a placeholder is built under the platform's own domain.
  const domainName = tenantDomainRegex.exec(row.main)?.[1]
  const domain = platform.hosts?.tenant?.find(isString) ?? host
  const params: UrlValues = {
    ...Object.fromEntries(names.map((name) => [name, valuesPassingChecks[name] ?? 'alice'])),
    scheme: 'https',
    host,
    ...(domainName && { [domainName]: domain }),
  }
  // The row is built from made-up values, which its own checks need not take.
  const mainRow: FeedUrlRow = { ...row, aliases: [], checks: undefined }
  const hosts = domainName ? { tenant: [domain] } : { exact: [host] }
  const table = defineTable([mainRow], { hosts })
  const value = table.buildUrl(row.key, params)

  if (!value) {
    throw new Error(`No URL built for ${row.main}`)
  }

  return { table, value }
}

type RowCase = {
  platform: Platform
  row: FeedUrlRow
}

const rowCases: Array<RowCase> = defaultPlatforms.flatMap((platform) => {
  return platform.feeds.rows.map((row) => ({ platform, row }))
})

const claimedRowCases = rowCases.filter(({ row }) => !row.isBuildOnly)
const buildOnlyRowCases = rowCases.filter(({ row }) => row.isBuildOnly)
// GitHub's private activity feed is built with its token, and its main URL leaves the token out.
const privateRowMain = '{scheme}://github.com/{owner}.private.atom?token={token}'
const publicRowCases = rowCases.filter(({ row }) => row.main !== privateRowMain)

describe('defaultPlatforms', () => {
  it.each(claimedRowCases)('should build $row.main as a URL its table reads', (rowCase) => {
    const { table, value } = buildOnOneRowTable(rowCase.platform, rowCase.row)
    const match = table.readUrl(value)

    expect(match?.isExactMatch).toBe(true)
  })

  it.each(claimedRowCases)("should build $row.main as its table's main URL", (rowCase) => {
    const { table, value } = buildOnOneRowTable(rowCase.platform, rowCase.row)

    expect(table.getMainUrl(value)).toBe(value)
  })

  it.each(buildOnlyRowCases)('should build $row.main as a URL its table never reads', (rowCase) => {
    const { table, value } = buildOnOneRowTable(rowCase.platform, rowCase.row)

    expect(table.getMainUrl(value)).toBeUndefined()
  })

  it.each(publicRowCases)(
    'should build $row.main as a URL its platform rewrites to no other',
    (rowCase) => {
      const { value } = buildOnOneRowTable(rowCase.platform, rowCase.row)

      expect(rowCase.platform.feeds.getMainFeedUrl(value) ?? value).toBe(value)
    },
  )
})

type TableCase = {
  name: string
  rows: Array<UrlRow>
}

const platformTableCases = Object.entries<Platform>(platforms).flatMap(([name, platform]) => {
  return [
    { name: `${name} feeds`, rows: platform.feeds.rows },
    { name: `${name} pages`, rows: platform.pages.rows },
    { name: `${name} sites`, rows: platform.sites?.rows ?? [] },
  ]
})

const embedTableCases = Object.entries(embeds).map(([name, table]) => {
  return { name: `${name} embeds`, rows: table.rows }
})

const faviconTableCases = Object.entries(favicons).map(([name, table]) => {
  return { name: `${name} favicons`, rows: table.rows }
})

const imageTableCases = Object.entries(images).map(([name, table]) => {
  return { name: `${name} images`, rows: table.rows }
})

const thumbnailTableCases = Object.entries(thumbnails).map(([name, table]) => {
  return { name: `${name} thumbnails`, rows: table.rows }
})

const videoTableCases = Object.entries(videos).map(([name, table]) => {
  return { name: `${name} videos`, rows: table.rows }
})

const audioTableCases = Object.entries(audios).map(([name, table]) => {
  return { name: `${name} audios`, rows: table.rows }
})

const fileTableCases = Object.entries(files).map(([name, table]) => {
  return { name: `${name} files`, rows: table.rows }
})

const iconTableCases = Object.entries(icons).map(([name, table]) => {
  return { name: `${name} icons`, rows: table.rows }
})

const tableCases: Array<TableCase> = [
  ...platformTableCases,
  ...embedTableCases,
  ...faviconTableCases,
  ...imageTableCases,
  ...thumbnailTableCases,
  ...videoTableCases,
  ...audioTableCases,
  ...fileTableCases,
  ...iconTableCases,
]

// The names a build of the template needs: every placeholder outside the query and the fragment,
// the open tail and the base left out, since both may be empty.
const getRequiredNames = (template: string): Array<string> => {
  return [...template.matchAll(placeholderRegex)]
    .map(([, name]) => name)
    .filter((name) => name !== 'tail' && name !== 'base')
}

const schemePlaceholder = '{scheme}'
const httpScheme = 'http://'

// Whether a page's values fill every name the feed row needs but its scheme.
const isFilledByPage = (row: FeedUrlRow, pageNames: Array<string>): boolean => {
  const feedNames = getRequiredNames(row.main).filter((name) => name !== 'scheme')

  return feedNames.length > 0 && feedNames.every((name) => pageNames.includes(name))
}

// The feeds an http page's values would build on a `{scheme}` row. A page row that writes its
// scheme reads no `scheme`, so such a build takes the https default, which an http-only host does
// not serve. A build takes the first row of a key the values fill, so only that row counts.
const getHttpPageBuilds = (platform: Platform): Array<string> => {
  const keys = [...new Set(platform.feeds.rows.map((row) => row.key))]

  return platform.pages.rows.flatMap((page) => {
    if (!page.main.startsWith(httpScheme)) {
      return []
    }

    const pageNames = getRequiredNames(page.main)

    return keys.flatMap((key) => {
      const feed = platform.feeds.rows.find(
        (row) => row.key === key && isFilledByPage(row, pageNames),
      )

      return feed?.main.startsWith(schemePlaceholder) ? [`${page.main} builds ${feed.main}`] : []
    })
  })
}

type PlatformCase = {
  name: string
  platform: Platform
}

const platformCases: Array<PlatformCase> = Object.entries<Platform>(platforms).map(
  ([name, platform]) => ({ name, platform }),
)

describe('every platform', () => {
  it.each(platformCases)(
    'should build no {scheme} feed of $name from the values of a page that writes http',
    ({ platform }) => {
      const value = getHttpPageBuilds(platform)
      const expected: Array<string> = []

      expect(value).toEqual(expected)
    },
  )
})

describe('every table', () => {
  it.each(tableCases)('should hold each row of the $name table once', (tableCase) => {
    const value = tableCase.rows.filter((row, index) => {
      return tableCase.rows.findIndex((other) => Bun.deepEquals(other, row)) !== index
    })
    const expected: Array<UrlRow> = []

    expect(value).toEqual(expected)
  })
})
