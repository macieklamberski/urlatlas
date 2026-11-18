import { describe, expect, it } from 'bun:test'
import { isString } from 'trousse'
import { defaultPlatforms } from './defaults.js'
import type { FeedUrlRow, Platform, UrlParams } from './types.js'
import { defineUrls } from './utils/tables.js'

const placeholderRegex = /\{(\w+)\*?\}/g

// The values a check of a platform asks for: digits for an id, a language code for a locale.
const checkedValues: UrlParams = {
  id: '42',
  userId: '42',
  playlistId: '42',
  appId: '42',
  clanId: '42',
  locale: 'en',
  language: 'en',
}

// A host the platform takes, so a row on `{host}` is read back where the platform claims it.
const getHost = ({ hosts }: Platform): string => {
  const exactHost = hosts?.exact?.find(isString)
  const tenantDomain = hosts?.tenants?.find(isString)

  if (exactHost) {
    return exactHost
  }

  if (tenantDomain) {
    return `alice.${tenantDomain}`
  }

  return 'example.com'
}

// A table of the main URL alone builds it, where the platform builds an earlier row of the key
// that the same values fill.
const buildMainUrl = (platform: Platform, row: FeedUrlRow): string => {
  const host = getHost(platform)
  const names = [...row.main.matchAll(placeholderRegex)].map(([, name]) => name)
  const params: UrlParams = {
    ...Object.fromEntries(names.map((name) => [name, checkedValues[name] ?? 'alice'])),
    scheme: 'https',
    host,
    root: `https://${host}`,
  }
  const mainRow: FeedUrlRow = { ...row, aliases: [] }
  const url = defineUrls([mainRow], { hosts: { exact: [host] } }).build(row.key, params)

  if (!url) {
    throw new Error(`No URL built for ${row.main}`)
  }

  return url
}

type RowCase = {
  platform: Platform
  row: FeedUrlRow
}

const rowCases: Array<RowCase> = defaultPlatforms.flatMap((platform) => {
  return platform.feeds.rows.map((row) => ({ platform, row }))
})

describe('defaultPlatforms', () => {
  it.each(rowCases)('should build $row.main as a URL its main URL leaves alone', (rowCase) => {
    const value = buildMainUrl(rowCase.platform, rowCase.row)

    expect(rowCase.platform.feeds.getMainFeedUrl(value) ?? value).toBe(value)
  })
})
