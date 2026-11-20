import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A site is known only by its markup, so its feeds are built under the portal or folder URL the
// page prints and claimed on no host. The search feed carries the search page's query as it is.
const feeds = defineFeedUrls('plone', [
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{root}/search_rss?{query}' },
  { key: 'site', main: '{root}/RSS', format: 'rdf' },
  { key: 'site', main: '{root}/rss.xml', format: 'rss' },
  { key: 'site', main: '{root}/atom.xml', format: 'atom' },
  { key: 'folder', main: '{root}/RSS', format: 'rdf' },
  { key: 'folder', main: '{root}/rss.xml', format: 'rss' },
  { key: 'folder', main: '{root}/atom.xml', format: 'atom' },
])

export const plone = {
  feeds,
} satisfies Platform
