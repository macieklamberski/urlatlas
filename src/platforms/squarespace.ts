import type { UrlReadOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform, withMethods } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { readPlusAsSpace } from '../utils/values.js'

const hosts = { tenant: ['squarespace.com'] }

// A site on its own domain is known only by its marker, so only a feed on a squarespace.com site
// is claimed. A Squarespace 5 site serves the `.xml` feeds, redirects them from https to http with
// a jsessionid, and answers `?format=rss` with a page.
const feeds = feedRows([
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
  {
    key: 'collection',
    main: '{scheme}://{host}/?format=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt'],
  },
  {
    key: 'collection',
    main: '{scheme}://{host}/{parent}/{collection}?format=rss',
    format: 'rss',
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
  { key: 'tag', main: '{scheme}://{host}/?tag={tag}&format=rss' },
  {
    key: 'comments',
    main: '{scheme}://{host}/{collection}/rss-comments.xml',
    aliases: ['{scheme}://{host}/{collection}/rss-comments.xml;jsessionid={session}'],
  },
])

// A first segment names a collection, and a category or tag page filters it by path or by query. A
// category wins over a tag where a page names both.
const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/{collection}/category/{category}{/tail*}' },
  { key: 'category', main: '{scheme}://{host}/{collection}{/tail*}?category={category}' },
  { key: 'tag', main: '{scheme}://{host}/{collection}/tag/{tag}{/tail*}' },
  { key: 'tag', main: '{scheme}://{host}/{collection}{/tail*}?tag={tag}' },
  { key: 'collection', main: '{scheme}://{host}/{collection}{/tail*}' },
])

const table = defineFeedUrls('squarespace', feeds, { hosts, lenient: { trailingSlash: true } })

// A category or tag path reads as the query does, `+` as a space: `/category/Bible+Talks` and
// `?category=Bible+Talks` list `Bible Talks`.
const valueNames = ['category', 'tag']

const readUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(table.readUrl(url, options), valueNames)
}

const pageTable = definePageUrls(pages, { hosts, lenient: { fixedCase: true } })

const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), valueNames)
}

// ponytail: a path value with `+` is built from its values, so the main URL drops the other query
// parameters a rewrite keeps. Respell the URL itself if a feed needs one of them.
const getMainFeedUrl = (url: string): string | undefined => {
  const match = table.readUrl(url)
  const read = readPlusAsSpace(match, valueNames)

  if (!read || read === match) {
    return table.getMainFeedUrl(url)
  }

  return table.getFeedUrl(read.key, { values: read.values, format: read.row.format })
}

export const squarespaceFeeds = withMethods(table, { readUrl, getMainFeedUrl })

export const squarespacePages = withMethods(pageTable, { readUrl: readPageUrl })

export const squarespace = definePlatform({
  hosts,
  feeds: squarespaceFeeds,
  pages: squarespacePages,
})
