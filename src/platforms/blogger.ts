import { decodePercent, isAnyOf, parseUrl } from 'trousse'
import type { UrlReadOptions } from 'urlmason'
import { defineTable } from 'urlmason'
import type { FeedFormat, FeedHint, Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['www.blogger.com', 'blogger.com', 'beta.blogger.com'] }

// Every host a row of the feeds table is on.
const feedHostRegex = /(?:^|\.)blogger\.com$/

// The parameters of Blogger's feed API that select or order entries. `category` gives the posts
// under a label, as the `/-/{label}` path does, and `path` the one post at a permalink.
// `redirect=false` stops a blog with FeedBurner set up from redirecting its feed there.
export const feedParams = [
  'category',
  'path',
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

// A feed URL keeps these and drops every other parameter.
export const feedQuery = `{?${feedParams.join()}}`
// The same parameters behind the `alt` a row writes itself.
export const altFeedQuery = `{&${feedParams.join()}}`

// `alt=atom` names the default feed. A URL can carry it beside another `alt`, as
// `?alt=atom&alt=rss`, or on a path that names a format, as `/rss.xml?alt=atom`. `alt=json` gives
// the entries as JSON, not a feed, and an empty `alt` gives an error, so no row reads either.
const defaultAltValue = 'atom'

const pairSeparatorRegex = /=(.*)/s

// One pair of a query: the text between two `&`, and the text before its first `=` and behind
// it, undefined for a bare name such as `rss`.
type QueryPair = {
  text: string
  rawName: string
  rawValue?: string
}

const toPair = (text: string): QueryPair => {
  const [rawName, rawValue] = text.split(pairSeparatorRegex)

  return { text, rawName, rawValue }
}

// A `+` is read as written here, so `alt+=atom` and `alt=+atom` stay for the table to refuse.
const isDefaultAlt = ({ rawName, rawValue = '' }: QueryPair): boolean => {
  return isAnyOf(decodePercent(rawName), 'alt') && isAnyOf(decodePercent(rawValue), defaultAltValue)
}

// The URL without the pairs that give the default `alt`, and as it is where it gives none. The
// href is cut by hand, since `search` and `hash` leave out a bare `?` and `#`.
const dropDefaultAlt = (url: URL): string => {
  if (!url.search) {
    return url.href
  }

  const [beforeHash] = url.href.split('#', 1)
  const [base] = beforeHash.split('?', 1)
  const hash = url.href.slice(beforeHash.length)
  const pairs = beforeHash
    .slice(base.length + 1)
    .split('&')
    .map(toPair)
  const otherPairs = pairs.filter((pair) => !isDefaultAlt(pair))

  if (otherPairs.length === pairs.length) {
    return url.href
  }

  const keptTexts = otherPairs.map((pair) => pair.text).filter(Boolean)

  if (keptTexts.length === 0) {
    return `${base}${hash}`
  }

  return `${base}?${keptTexts.join('&')}${hash}`
}

type AltMatch = {
  isExact: boolean
  isAlias: boolean
  row: { format?: FeedFormat }
}

type AltTable<Match extends AltMatch> = {
  getFeedHint: (url: string) => FeedHint | undefined
  getMainFeedUrl: (url: string) => string | undefined
  readUrl: (url: string, options?: UrlReadOptions) => Match | undefined
}

type CleanedUrl<Match extends AltMatch> = {
  url: string
  isChanged: boolean
  match: Match
}

// A table reads a URL without its default `alt`, so the `alt` that stays picks the row. One the
// rows do not list, as `alt=rss2` or `alt=rss` on `/atom.xml`, is refused by the table itself.
export const withDefaultAltDropped = <Match extends AltMatch, Table extends AltTable<Match>>(
  table: Table,
  hostRegex: RegExp,
): Table => {
  const readCleaned = (url: string, options?: UrlReadOptions): CleanedUrl<Match> | undefined => {
    // The table parses the URL, so a name is read here as the parser leaves it, as `%61lt`.
    const cleanedUrl = parseUrl(url)

    if (!cleanedUrl) {
      return
    }

    // A URL on another host is none of the table's, so its query is never parsed. A read in a
    // folder or on any host reads any host.
    if (!options && !hostRegex.test(cleanedUrl.hostname)) {
      return
    }

    const cleanedHref = dropDefaultAlt(cleanedUrl)
    const match = table.readUrl(cleanedHref, options)

    if (!match) {
      return
    }

    return { url: cleanedHref, isChanged: cleanedHref !== cleanedUrl.href, match }
  }

  return {
    ...table,
    readUrl: (url: string, options?: UrlReadOptions) => readCleaned(url, options)?.match,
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
const feeds = feedRows([
  {
    key: 'feed',
    main: `https://www.blogger.com/feeds{/feedPath*}${feedQuery}`,
    format: 'atom',
    aliases: [`https://beta.blogger.com/feeds{/feedPath*}${feedQuery}`],
  },
  {
    key: 'feed',
    main: `https://www.blogger.com/feeds{/feedPath*}?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`https://beta.blogger.com/feeds{/feedPath*}?alt=rss${altFeedQuery}`],
  },
])

const sites = pageRows([
  { key: 'site', main: 'https://www.blogger.com', aliases: ['https://beta.blogger.com'] },
])

const pages = pageRows([])

export const blogger = {
  hosts,
  feeds: withDefaultAltDropped(
    defineFeedUrls('blogger', feeds, { isQueryKept: false }),
    feedHostRegex,
  ),
  sites: defineTable(sites),
  pages: definePageUrls(pages),
} satisfies Platform
