import { endsWithAnyOf, getQueryParam, isAnyOf, isObject, parseUrl } from 'trousse'
import type { UrlReadOptions, UrlValues } from 'urlmason'
import { checks, hosts } from '../pages/omeka.js'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A site on a custom domain is known only by its marker, so its feeds are built in resolve, under
// the install root the page gives, and claimed only on Omeka's own domain. A browse query other
// than the dropped parameters makes a feed the filtered items one. The short `/items` route and an
// item shown inside an exhibit serve the same feeds, so they are claimed under the same keys.
const feeds = feedRows([
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse?output=rss2{&query*}',
    format: 'rss',
    aliases: [
      '{scheme}://{host}{/base*}/items?output=rss2',
      // A site whose homepage is the items browse serves the items feed at its root too.
      '{scheme}://{host}{/base*}/?output=rss2',
    ],
  },
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse?output=atom{&query*}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}{/base*}/items?output=atom',
      '{scheme}://{host}{/base*}/?output=atom',
    ],
  },
  // The browse serves the items feed page by page.
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse/{page}?output=rss2',
    format: 'rss',
  },
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse/{page}?output=atom',
    format: 'atom',
  },
  {
    key: 'filtered-items',
    main: '{scheme}://{host}{/base*}/items/browse/tag/{tag}?output=rss2',
    format: 'rss',
  },
  {
    key: 'filtered-items',
    main: '{scheme}://{host}{/base*}/items/browse/tag/{tag}?output=atom',
    format: 'atom',
  },
  // A browse query that filters the items builds the filtered items feed. Reads take the items
  // rows above first and name the filtered feed from the query.
  {
    key: 'filtered-items',
    main: '{scheme}://{host}{/base*}/items/browse?output=rss2{&query*}',
    format: 'rss',
  },
  {
    key: 'filtered-items',
    main: '{scheme}://{host}{/base*}/items/browse?output=atom{&query*}',
    format: 'atom',
  },
  {
    key: 'item',
    main: '{scheme}://{host}{/base*}/items/show/{id}?output=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}{/base*}/exhibits/show/{exhibit}/item/{id}?output=atom'],
  },
])

const table = defineFeedUrls('omeka', feeds, {
  hosts,
  checks,
  lenient: { tenantWww: true },
})

// Omeka drops the page, the search button and the output from the browse query when it prints a
// feed link, and a sorted feed stays the items feed. Any other parameter filters the items:
// `/items/browse?collection=10&output=rss2` is the filtered items feed.
const unfilteredParams = ['page', 'submit_search', 'output', 'sort_dir', 'sort_field']

const isFilteringQuery = (names: Iterable<string>): boolean => {
  const isUnfiltered = [...names].every((name) => {
    return isAnyOf(name, unfilteredParams)
  })

  return !isUnfiltered
}

const isFilteredBrowse = (url: string): boolean => {
  return isFilteringQuery(parseUrl(url)?.searchParams.keys() ?? [])
}

// A filtered items build names a tag or a query that filters. Without either it would write the
// items feed under the filtered key, so it builds nothing.
const getFilteredValues = (values: UrlValues, key: string): UrlValues | undefined => {
  if (key !== 'filtered-items' || values.tag) {
    return values
  }

  const query = isObject(values.query) ? Object.keys(values.query) : []

  if (!isFilteringQuery(query)) {
    return
  }

  return values
}

const formReservedRegex = /[!'()*~]/g

// PHP's `urlencode`, which Omeka's `http_build_query` applies to each name and value.
const encodeFormPart = (value: string): string => {
  return encodeURIComponent(value)
    .replace(formReservedRegex, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`)
    .replaceAll('%20', '+')
}

// Omeka prints a browse feed link as the page's query in its order, form-encoded, then `output`:
// a page on `?tags=art,design&search=old%20maps` prints
// `?tags=art%2Cdesign&search=old+maps&output=rss2`.
const respellBrowseUrl = (url: string): string => {
  const parsedUrl = parseUrl(url)
  const output = getQueryParam(parsedUrl, 'output')

  if (!parsedUrl || !endsWithAnyOf(parsedUrl.pathname, '/items/browse') || !output) {
    return url
  }

  parsedUrl.searchParams.delete('output')

  const query = [...parsedUrl.searchParams, ['output', output]].map(([name, value]) => {
    return `${encodeFormPart(name)}=${encodeFormPart(value)}`
  })

  parsedUrl.search = query.join('&')

  return parsedUrl.href
}

// A self-hosted install is read with `{ isAnyHost: true }`, so its filtered browse feed reads as
// the filtered items feed too.
const readUrl = (url: string, options?: UrlReadOptions) => {
  const match = table.readUrl(url, options)

  if (match?.key !== 'items' || !isFilteredBrowse(url)) {
    return match
  }

  return { ...match, key: 'filtered-items' as const }
}

const getFeedHint: typeof table.getFeedHint = (url, options) => {
  const hint = table.getFeedHint(url, options)

  if (hint?.key !== 'omeka:items' || !isFilteredBrowse(url)) {
    return hint
  }

  return { ...hint, key: 'omeka:filtered-items' }
}

export const omeka = {
  ...withFeedBuildHooks(table, { values: getFilteredValues, url: respellBrowseUrl }),
  readUrl,
  getFeedHint,
} as const
