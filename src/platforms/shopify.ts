import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['myshopify.com'] }

const checks = { locale: isLocale }

// A store on its own domain is known only by its header, so its feeds are built here but not
// claimed. A collection and a collection narrowed to product tags are linked from pages `resolve`
// does not read, so the table only claims them.
const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/blogs/{handle}.atom' },
  { key: 'blog-tag', main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}.atom' },
  { key: 'collection', main: '{scheme}://{host}/collections/{handle}.atom' },
  { key: 'collection-tag', main: '{scheme}://{host}/collections/{handle}/{tags}.atom' },
  // Below the feeds without a locale, so `/collections/collections/{tags}.atom` reads as a
  // collection named collections, not as the locale `collections`.
  { key: 'blog', main: '{scheme}://{host}/{locale}/blogs/{handle}.atom' },
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}.atom',
  },
  { key: 'collection', main: '{scheme}://{host}/{locale}/collections/{handle}.atom' },
  {
    key: 'collection-tag',
    main: '{scheme}://{host}/{locale}/collections/{handle}/{tags}.atom',
  },
])

const pages = pageRows([])

export const shopify = {
  hosts,
  feeds: defineFeedUrls('shopify', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
