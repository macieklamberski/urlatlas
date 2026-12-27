import type { UrlReadOptions } from 'urlmason'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { readPlusAsSpace } from '../../utils/values.js'
import { hosts, valueNames } from '../pages/squarespace.js'

// A site on its own domain is known only by its marker, so only a feed on a squarespace.com site
// is claimed. A Squarespace 5 site serves the `.xml` feeds, redirects them from https to http with
// a jsessionid, and answers `?format=rss` with a page.
const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}/{collection}?category={category}&format=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/{collection}/category/{category}?format=rss'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/?category={category}&format=rss',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/{collection}/rss.xml?categoryId={categoryId}',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/{collection}/rss.xml;jsessionid={session}?categoryId={categoryId}',
    ],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/{collection}/atom.xml?categoryId={categoryId}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/{collection}/atom.xml;jsessionid={session}?categoryId={categoryId}',
    ],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/{collection}/rdf.xml?categoryId={categoryId}',
    format: 'rdf',
    aliases: [
      '{scheme}://{host}/{collection}/rdf.xml;jsessionid={session}?categoryId={categoryId}',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/{collection}?tag={tag}&format=rss',
    aliases: ['{scheme}://{host}/{collection}/tag/{tag}?format=rss'],
  },
  // Above the row without a parent, since a build takes the first row its values fill.
  {
    key: 'collection',
    main: '{scheme}://{host}/{parent}/{collection}?format=rss',
    format: 'rss',
  },
  {
    key: 'collection',
    main: '{scheme}://{host}/{collection}?format=rss',
    format: 'rss',
    aliases: [
      // One fixed value every site answers with the same feed as `format=rss`. Any other value
      // after `sqsp_rss_` answers the page.
      '{scheme}://{host}/{collection}?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt',
    ],
  },
  { key: 'tag', main: '{scheme}://{host}/?tag={tag}&format=rss' },
  {
    key: 'collection',
    main: '{scheme}://{host}/?format=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt'],
  },
  // A row of its own, since only a newer site redirects it to `?format=rss`. A Squarespace 5
  // site serves the feed here and a page there.
  {
    key: 'collection',
    main: '{scheme}://{host}/{collection}/rss.xml',
    format: 'rss',
    aliases: ['{scheme}://{host}/{collection}/rss.xml;jsessionid={session}'],
  },
  {
    key: 'collection',
    main: '{scheme}://{host}/{collection}/atom.xml',
    format: 'atom',
    aliases: ['{scheme}://{host}/{collection}/atom.xml;jsessionid={session}'],
  },
  {
    key: 'collection',
    main: '{scheme}://{host}/{collection}/rdf.xml',
    format: 'rdf',
    aliases: ['{scheme}://{host}/{collection}/rdf.xml;jsessionid={session}'],
  },
  {
    key: 'comments',
    main: '{scheme}://{host}/{collection}/rss-comments.xml',
    aliases: ['{scheme}://{host}/{collection}/rss-comments.xml;jsessionid={session}'],
  },
])

const table = defineFeedUrls('squarespace', feeds, {
  hosts,
  lenient: { tenantWww: true, trailingSlash: true },
})

const readUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(table.readUrl(url, options), valueNames)
}

// ponytail: a path value with `+` is built from its values, so the main URL drops the other query
// parameters a rewrite keeps. Respell the URL itself if a feed needs one of them.
const getMainFeedUrl: typeof table.getMainFeedUrl = (url, options) => {
  const match = table.readUrl(url, options)
  const read = readPlusAsSpace(match, valueNames)

  if (!read || read === match) {
    return table.getMainFeedUrl(url, options)
  }

  return table.getFeedUrl(read.key, { values: read.values, format: read.row.format })
}

export const squarespace = { ...table, readUrl, getMainFeedUrl } as const
