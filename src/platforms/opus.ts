import type { UrlReadOptions, UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { flattenPathPairs, type PathPair, parsePathPairs } from '../utils/pairs.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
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

// A build writes the pairs as the main URL does. Its raw values run through the same step, since
// a raw value pairs with its value by list position.
const orderPairs = (values: UrlValues): UrlValues => {
  const pairs = Array.isArray(values.pairs) ? parsePathPairs(values.pairs) : undefined

  if (!pairs) {
    return values
  }

  const mainPairs = pairs.filter(([key]) => !droppedKeys.includes(key)).toSorted(comparePairs)

  return { ...values, pairs: flattenPathPairs(mainPairs) }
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
const pages = urlRows([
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

const table = withFeedBuildHooks(defineFeedUrls('opus', feeds, { isFallThrough: true }), {
  values: orderPairs,
  rawValues: orderPairs,
})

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

  const spacedPairs = pairs.map(([key, value]): PathPair => [key, value.replaceAll('+', ' ')])

  return table.getFeedUrl(match.key, {
    values: { ...match.values, pairs: flattenPathPairs(spacedPairs) },
  })
}

export const opus = definePlatform({
  feeds: { ...table, getMainFeedUrl },
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
})
