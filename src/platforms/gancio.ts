import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'tag', main: '{root}/feed/rss/tag/{tag}' },
  { key: 'place', main: '{root}/feed/rss/place/{place}' },
  { key: 'collection', main: '{root}/feed/rss/collection/{collection}' },
  { key: 'site', main: '{root}/feed/rss' },
])

// The default layout prints the `custom_css` stylesheet at the install's root, so its URL gives the
// root every page of the install is read under. A place page is `/place/{id}/{name}`.
const pages = pageRows([
  { key: 'stylesheet', main: '{root}/custom_css' },
  { key: 'script', main: '{root}/gancio-events.es.js' },
  { key: 'tag', main: '{root}/tag/{tag}/{*}' },
  { key: 'place', main: '{root}/place/{place}/{*}' },
  { key: 'collection', main: '{root}/collection/{collection}/{*}' },
  { key: 'site', main: '{root}/{*}' },
])

export const gancio = {
  feeds: defineFeedUrls('gancio', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
