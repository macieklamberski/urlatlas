import type { FeedHint, Platform } from '../types.js'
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

// `alt=atom`, `alt=json` and an empty `alt` name the default feed. A URL can carry one beside
// another `alt`, as `?alt=atom&alt=rss`, or on a path that names a format, as `/rss.xml?alt=json`.
const dropDefaultAlt = (url: string): string => {
  const queryStart = url.indexOf('?')

  if (queryStart < 0) {
    return url
  }

  const hashStart = url.indexOf('#', queryStart)
  const queryEnd = hashStart < 0 ? url.length : hashStart
  const pairs = url.slice(queryStart + 1, queryEnd).split('&')
  const keptPairs = pairs.filter((pair) => !defaultAltRegex.test(pair))

  if (keptPairs.length === pairs.length) {
    return url
  }

  const query = keptPairs.length > 0 ? `?${keptPairs.join('&')}` : ''

  return `${url.slice(0, queryStart)}${query}${url.slice(queryEnd)}`
}

type AltTable = {
  getFeedHint: (url: string) => FeedHint | undefined
  getMainFeedUrl: (url: string) => string | undefined
  read: (url: string) => { isExact: boolean } | undefined
}

// A table reads a URL without its default `alt`, so the `alt` that stays picks the row.
export const withDefaultAltDropped = <Table extends AltTable>(table: Table): Table => {
  return {
    ...table,
    getFeedHint: (url: string) => table.getFeedHint(dropDefaultAlt(url)),
    getMainFeedUrl: (url: string) => {
      const cleanedUrl = dropDefaultAlt(url)
      const mainUrl = table.getMainFeedUrl(cleanedUrl)

      if (mainUrl || cleanedUrl === url) {
        return mainUrl
      }

      // Without its default `alt` the URL can be the main URL already.
      if (table.read(cleanedUrl)?.isExact) {
        return cleanedUrl
      }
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
