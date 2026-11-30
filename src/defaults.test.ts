import { describe, expect, it } from 'bun:test'
import { isString } from 'trousse'
import { defineTable, type UrlTable, type UrlValues } from 'urlmason'
import { defaultPlatforms } from './defaults.js'
import type { FeedUrlRow, Platform } from './types.js'

const placeholderRegex = /\{\/?(\w+)\*?\}/g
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

  it.each(rowCases)(
    'should build $row.main as a URL its platform rewrites to no other',
    (rowCase) => {
      const { value } = buildOnOneRowTable(rowCase.platform, rowCase.row)

      expect(rowCase.platform.feeds.getMainFeedUrl(value) ?? value).toBe(value)
    },
  )
})
