import { describe, expect, it } from 'bun:test'
import { isString, parseUrl } from 'trousse'
import { defaultPlatforms } from '../src/exports/index.js'
import feeds from './feeds.jsonc'
import { deprecationsKey } from './utils.js'

const feedWordRegex = /^(?:rss2?|atom|feeds?|index)$|\.(?:rss|xml|atom|rdf)$/i
const wordsRegex = /\w+/g

const {
  [deprecationsKey]: deprecations,
  ...checkList
}: Record<string, Record<string, unknown>> = feeds
const entries = Object.values(checkList).flatMap((kinds) => Object.entries(kinds))

// A kind with no public sample holds `false`, with its reason in a comment beside it.
const isSkip = (entry: unknown): boolean => {
  return entry === false
}

const isSample = (entry: unknown): boolean => {
  const urls = Array.isArray(entry) ? entry : [entry]

  return urls.length > 0 && urls.every((url) => isString(url) && parseUrl(url) !== undefined)
}

const sampleReads = defaultPlatforms.flatMap(({ feeds, pages }) => {
  const samples = entries
    .filter(([key]) => key.startsWith(`${feeds.platform}:`))
    .flatMap(([, entry]) => entry)
    .filter(isString)

  return samples.map((url) => ({
    url,
    page: pages?.readUrl(url),
    isPageFeed: feeds.readUrl(pages?.getMainUrl(url) ?? '') !== undefined,
  }))
})

type PageRead = (typeof sampleReads)[number]['page']

// The values that name the page. One that only an alias writes, as the `atom` of GitLab's
// `?format=atom`, names the feed's format.
const getPageNames = (page: PageRead): Array<string> => {
  const written: Array<string> = page?.row.main.match(wordsRegex) ?? []

  return Object.entries(page?.values ?? {})
    .filter(([name]) => written.includes(name))
    .flatMap(([, value]) => (isString(value) ? value : Object.values(value ?? {}).flat()))
}

// Pages whose own name is a feed word.
const feedWordPages = [
  'https://www.bing.com/news/search?q=rss&format=rss',
  'https://www.bing.com/search?q=rss&format=rss',
  'https://b.hatena.ne.jp/q/rss?mode=rss',
  'https://index.medium.com/feed',
  'https://index.medium.com/feed/tagged/work',
]

const feedOnlyPages = [
  'https://gist.github.com/macieklamberski.atom',
  // A station has no page under its id, only its feed.
  'https://anchor.fm/s/133d445c/podcast/rss',
]

describe('feeds check list', () => {
  it('should hold a sample or a skip for every feed of every platform table', () => {
    const listed = entries.map(([key]) => key)
    const value = defaultPlatforms
      .flatMap(({ feeds }) => feeds.rows.map((row) => `${feeds.platform}:${row.key}`))
      .filter((key) => !listed.includes(key))
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should hold only sample URLs and skips', () => {
    const value = entries
      .filter(([, entry]) => !isSkip(entry) && !isSample(entry))
      .map(([key]) => key)
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should hold no sample that reads as a page named by its feed path', () => {
    const value = sampleReads
      .filter(({ page }) => getPageNames(page).some((name) => feedWordRegex.test(name)))
      .map(({ url }) => url)
      .filter((url) => !feedWordPages.includes(url))
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should hold no sample whose page links a feed', () => {
    const value = sampleReads
      .filter(({ isPageFeed }) => isPageFeed)
      .map(({ url }) => url)
      .filter((url) => !feedOnlyPages.includes(url))
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should name only platform blocks of the list as deprecated', () => {
    const value = Object.keys(deprecations ?? {}).filter(
      (platform) => !Object.hasOwn(checkList, platform),
    )
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })
})
