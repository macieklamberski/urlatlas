import type { UrlReadOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { flattenPathPairs, type PathPair, parsePathPairs } from '../utils/pairs.js'
import { definePlatform, withMethods } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// OPUS drops these from the search parameters when it prints the page's feed link.
const droppedKeys = ['rows', 'start', 'sortfield', 'sortorder', 'browsing']

// The keys that name the kind lead the main URL, as OPUS's own feed link writes them.
const leadKeys = ['searchtype', 'id', 'query']

// OPUS reads a key and a search type in the case written: `SearchType/collection` and
// `searchtype/Collection` serve the latest documents of the whole site.
const getPairValue = (pairs: Array<PathPair>, key: string): string | undefined => {
  return pairs.find(([name]) => name === key)?.[1]
}

// A check sees the pairs joined with slashes, so an encoded slash in a value shifts the pairs
// after it.
const isCollectionPairs = (value: string): boolean => {
  const pairs = parsePathPairs(value.split('/'))

  if (!pairs) {
    return false
  }

  return (
    getPairValue(pairs, 'searchtype') === 'collection' &&
    digitsRegex.test(getPairValue(pairs, 'id') ?? '')
  )
}

const isSearchPairs = (value: string): boolean => {
  const pairs = parsePathPairs(value.split('/'))

  if (!pairs) {
    return false
  }

  return getPairValue(pairs, 'searchtype') === 'simple' && !!getPairValue(pairs, 'query')
}

const getKeyRank = (key: string): number => {
  const index = leadKeys.indexOf(key)

  return index === -1 ? leadKeys.length : index
}

const comparePairs = ([left]: PathPair, [right]: PathPair): number => {
  const rankDifference = getKeyRank(left) - getKeyRank(right)

  if (rankDifference !== 0) {
    return rankDifference
  }

  return left.localeCompare(right)
}

// Zend reads the search parameters as key and value pairs after the route, in any order. An empty
// value, as `doctypefq//id/5`, reads nothing.
const feeds = feedRows([
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/rss/index/index{/pairs*}',
    format: 'rss',
    checks: { pairs: isCollectionPairs },
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://{host}{/base*}/rss/index/index{/pairs*}',
    format: 'rss',
    checks: { pairs: isSearchPairs },
  },
])

// Every OPUS 4 layout ships the core `frontdoorutil.js` under the install root, as
// `/opus4/layouts/opus4-zwi2/js/frontdoorutil.js`, whatever the layout is named.
const pages = pageRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/layouts/{layout}/js/frontdoorutil.js' },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/solrsearch/index/search{/pairs*}',
    checks: { pairs: isCollectionPairs },
  },
  {
    key: 'search',
    main: '{scheme}://{host}{/base*}/solrsearch/index/search{/pairs*}',
    checks: { pairs: isSearchPairs },
  },
])

const table = defineFeedUrls('opus', feeds, { isFallThrough: true })

// A site is known only by its markup, so its feeds are read on any host the caller names. Zend
// reads a `+` in a value as a space, so a literal `+` cannot be written.
const getMainFeedUrl = (url: string, options?: UrlReadOptions): string | undefined => {
  const match = table.readUrl(url, options)

  if (!match) {
    return
  }

  const pairs = parsePathPairs(match.values.pairs)

  if (!pairs) {
    return
  }

  const mainPairs = pairs
    .map(([key, value]): PathPair => [key, value.replaceAll('+', ' ')])
    .filter(([key]) => !droppedKeys.includes(key))
    .toSorted(comparePairs)

  return table.getFeedUrl(match.key, {
    values: { ...match.values, pairs: flattenPathPairs(mainPairs) },
  })
}

export const opusFeeds = withMethods(table, { getMainFeedUrl })

export const opusPages = definePageUrls(pages)

export const opus = definePlatform({
  feeds: opusFeeds,
  pages: opusPages,
})
