import { definePageUrls } from '../../utils/pages.js'
import { type PathPair, parsePathPairs } from '../../utils/pairs.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// OPUS reads a key and a search type in the case written: `SearchType/collection` and
// `searchtype/Collection` serve the latest documents of the whole site.
const getPairValue = (pairs: Array<PathPair>, key: string): string | undefined => {
  return pairs.find(([name]) => name === key)?.[1]
}

// A check sees the pairs joined with slashes, so an encoded slash in a value shifts the pairs
// after it.
export const isCollectionPairs = (value: string): boolean => {
  const pairs = parsePathPairs(value.split('/'))

  if (!pairs) {
    return false
  }

  return (
    getPairValue(pairs, 'searchtype') === 'collection' &&
    digitsRegex.test(getPairValue(pairs, 'id') ?? '')
  )
}

export const isSearchPairs = (value: string): boolean => {
  const pairs = parsePathPairs(value.split('/'))

  if (!pairs) {
    return false
  }

  return getPairValue(pairs, 'searchtype') === 'simple' && !!getPairValue(pairs, 'query')
}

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

export const opus = definePageUrls(pages, { lenient: { textCase: true } })
