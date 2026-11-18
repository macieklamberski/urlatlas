import { parseUrl } from 'trousse'
import type { FeedFormat, FeedHint, Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['www.blogger.com', 'blogger.com', 'beta.blogger.com'] }

// The parameters of Blogger's feed API that select or order entries. `redirect=false` stops a
// blog with FeedBurner set up from redirecting its feed there. `v`, the old API version, and any
// `alt` a row does not set name the same feed.
export const feedParams = [
  'max-results',
  'start-index',
  'orderby',
  'redirect',
  'published-min',
  'published-max',
  'updated-min',
  'updated-max',
  'q',
]

const defaultAltRegex = /^alt(?:=(?:atom|json)?)?$/i
const altRegex = /^alt(?:=|$)/i

const getQueryBounds = (url: string): [start: number, end: number] | undefined => {
  const hashStart = url.indexOf('#')
  const queryStart = url.indexOf('?')

  // A `?` after the `#` is part of the fragment.
  if (queryStart < 0 || (hashStart >= 0 && hashStart < queryStart)) {
    return
  }

  return [queryStart, hashStart < 0 ? url.length : hashStart]
}

// `alt=atom`, `alt=json` and an empty `alt` name the default feed. A URL can carry one beside
// another `alt`, as `?alt=atom&alt=rss`, or on a path that names a format, as `/rss.xml?alt=json`.
const dropDefaultAlt = (url: string): string => {
  const bounds = getQueryBounds(url)

  if (!bounds) {
    return url
  }

  const [queryStart, queryEnd] = bounds
  const pairs = url.slice(queryStart + 1, queryEnd).split('&')
  const otherPairs = pairs.filter((pair) => !defaultAltRegex.test(pair))

  if (otherPairs.length === pairs.length) {
    return url
  }

  const keptPairs = otherPairs.filter((pair) => pair)
  const query = keptPairs.length > 0 ? `?${keptPairs.join('&')}` : ''

  return `${url.slice(0, queryStart)}${query}${url.slice(queryEnd)}`
}

const hasAlt = (url: string): boolean => {
  const bounds = getQueryBounds(url)

  if (!bounds) {
    return false
  }

  const [queryStart, queryEnd] = bounds

  return url
    .slice(queryStart + 1, queryEnd)
    .split('&')
    .some((pair) => altRegex.test(pair))
}

type AltMatch = {
  isExact: boolean
  isAlias: boolean
  row: { format?: FeedFormat }
}

type AltTable<Match extends AltMatch> = {
  getFeedHint: (url: string) => FeedHint | undefined
  getMainFeedUrl: (url: string) => string | undefined
  read: (url: string) => Match | undefined
}

// A table reads a URL without its default `alt`, so the `alt` that stays picks the row. An `alt`
// that stays on a row which sets none, as `alt=rss` on `/atom.xml`, names a feed no row knows,
// so the URL is neither claimed nor rewritten.
export const withDefaultAltDropped = <Match extends AltMatch, Table extends AltTable<Match>>(
  table: Table,
): Table => {
  const readCleaned = (url: string): { cleanedUrl: string; match: Match } | undefined => {
    const cleanedUrl = dropDefaultAlt(url)
    const match = table.read(cleanedUrl)

    if (!match || (hasAlt(cleanedUrl) && match.row.format !== 'rss')) {
      return
    }

    return { cleanedUrl, match }
  }

  return {
    ...table,
    read: (url: string) => readCleaned(url)?.match,
    getFeedHint: (url: string) => {
      const cleaned = readCleaned(url)

      if (!cleaned) {
        return
      }

      return table.getFeedHint(cleaned.cleanedUrl)
    },
    getMainFeedUrl: (url: string) => {
      const cleaned = readCleaned(url)

      if (!cleaned) {
        return
      }

      const { cleanedUrl, match } = cleaned
      const mainUrl = table.getMainFeedUrl(cleanedUrl)

      if (mainUrl || cleanedUrl === url) {
        return mainUrl
      }

      const parsedUrl = parseUrl(cleanedUrl)

      // Without its default `alt` the URL can be the main URL already. Anything else the table
      // left alone stays as it is: an alias, another spelling, a URL with credentials.
      if (
        !match.isExact ||
        match.isAlias ||
        !parsedUrl ||
        parsedUrl.username ||
        parsedUrl.password
      ) {
        return
      }

      return parsedUrl.href
    },
  }
}

// Blogger serves every feed of a blog under the blog's id on www.blogger.com. The id names no
// blog host, so these feeds are no alias of a blogspot.com one.
const feeds = defineFeedUrls(
  'blogger',
  [
    {
      key: 'feed',
      main: 'https://www.blogger.com/feeds/{path*}',
      format: 'atom',
      aliases: ['https://beta.blogger.com/feeds/{path*}'],
    },
    {
      key: 'feed',
      main: 'https://www.blogger.com/feeds/{path*}?alt=rss',
      format: 'rss',
      aliases: ['https://beta.blogger.com/feeds/{path*}?alt=rss'],
    },
  ],
  { keptParams: feedParams },
)

const sites = defineUrls([
  { key: 'site', main: 'https://www.blogger.com', aliases: ['https://beta.blogger.com'] },
])

export const blogger = {
  hosts,
  feeds: withDefaultAltDropped(feeds),
  sites,
} satisfies Platform
