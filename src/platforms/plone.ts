import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site is known only by its markup, so its feeds are built under the portal or folder URL the
// page prints and claimed on no host. The search feed carries the search page's query as it is.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{root}/search_rss?{query}' },
  { key: 'site', main: '{root}/RSS', format: 'rdf' },
  { key: 'site', main: '{root}/rss.xml', format: 'rss' },
  { key: 'site', main: '{root}/atom.xml', format: 'atom' },
  { key: 'folder', main: '{root}/RSS', format: 'rdf' },
  { key: 'folder', main: '{root}/rss.xml', format: 'rss' },
  { key: 'folder', main: '{root}/atom.xml', format: 'atom' },
])

// The search page sits under the portal root, at `search` or the view name `@@search`. The site
// page is the portal root itself.
const pages = pageRows([
  { key: 'search', main: '{root}/search', aliases: ['{root}/@@search'] },
  { key: 'site', main: '{root}' },
])

export const plone = {
  feeds: defineFeedUrls('plone', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
