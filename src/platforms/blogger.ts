import { decodePercent, isAnyOf, parseUrl } from 'trousse'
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

// `alt=atom`, `alt=json` and an empty `alt` name the default feed. A URL can carry one beside
// another `alt`, as `?alt=atom&alt=rss`, or on a path that names a format, as `/rss.xml?alt=json`.
const defaultAltValues = ['atom', 'json', '']

const getPairName = (pair: string): string => {
  return decodePercent(pair.split('=')[0])
}

const getPairValue = (pair: string): string => {
  const [, ...valueParts] = pair.split('=')

  return decodePercent(valueParts.join('='))
}

const isAlt = (pair: string): boolean => {
  return isAnyOf(getPairName(pair), 'alt')
}

const isDefaultAlt = (pair: string): boolean => {
  return isAlt(pair) && isAnyOf(getPairValue(pair), defaultAltValues)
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

type CleanedUrl<Match extends AltMatch> = {
  url: string
  isChanged: boolean
  match: Match
}

// A table reads a URL without its default `alt`, so the `alt` that stays picks the row. One that
// stays with another value than `rss`, or on a row which sets none, as on `/atom.xml`, names a
// feed no row knows, so that URL is neither claimed nor rewritten.
export const withDefaultAltDropped = <Match extends AltMatch, Table extends AltTable<Match>>(
  table: Table,
): Table => {
  const readCleaned = (url: string): CleanedUrl<Match> | undefined => {
    // The table parses the URL, so a name is read here as the parser leaves it, as `%61lt`.
    const cleanedUrl = parseUrl(url)

    if (!cleanedUrl) {
      return
    }

    const parsedHref = cleanedUrl.href
    const pairs = cleanedUrl.search.slice(1).split('&')
    const otherPairs = pairs.filter((pair) => !isDefaultAlt(pair))
    const isChanged = otherPairs.length !== pairs.length

    if (isChanged) {
      const keptPairs = otherPairs.filter((pair) => pair)

      // The setter removes one leading `?`, which a pair can start with, so it is written here.
      cleanedUrl.search = keptPairs.length > 0 ? `?${keptPairs.join('&')}` : ''
    }

    const cleanedHref = isChanged ? cleanedUrl.href : parsedHref
    const match = table.read(cleanedHref)
    const stayingAlts = otherPairs.filter(isAlt)
    const isOtherFormat = stayingAlts.some((pair) => getPairValue(pair) !== 'rss')

    if (!match || isOtherFormat || (stayingAlts.length > 0 && match.row.format !== 'rss')) {
      return
    }

    return { url: cleanedHref, isChanged, match }
  }

  return {
    ...table,
    read: (url: string) => readCleaned(url)?.match,
    getFeedHint: (url: string) => {
      const cleaned = readCleaned(url)

      if (!cleaned) {
        return
      }

      return table.getFeedHint(cleaned.url)
    },
    getMainFeedUrl: (url: string) => {
      const cleaned = readCleaned(url)

      if (!cleaned) {
        return
      }

      const mainUrl = table.getMainFeedUrl(cleaned.url)

      if (mainUrl || !cleaned.isChanged) {
        return mainUrl
      }

      const parsedUrl = parseUrl(cleaned.url)
      const hasCredentials = Boolean(parsedUrl?.username || parsedUrl?.password)

      // Without its default `alt` the URL can be the main URL already. Anything else the table
      // left alone stays as it is: an alias, another spelling, a URL with credentials.
      if (!cleaned.match.isExact || cleaned.match.isAlias || hasCredentials) {
        return
      }

      return cleaned.url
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
