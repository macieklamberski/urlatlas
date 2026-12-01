import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { tenant: ['myshopify.com'] }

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

// A store on its own domain is read under its origin. A market serves its pages under a locale
// folder, as `/en-us/blogs/news`. A handle or a tag holds no dot, so `.atom` is the feed's format.
const pages = pageRows([
  { key: 'blog-tag', main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}.atom' },
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}{/tail*}',
    checks: { tag: dotlessRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/{locale}/blogs/{handle}.atom' },
  {
    key: 'blog',
    main: '{scheme}://{host}/{locale}/blogs/{handle}{/tail*}',
    checks: { handle: dotlessRegex },
  },
  { key: 'blog-tag', main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}.atom' },
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}{/tail*}',
    checks: { tag: dotlessRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/blogs/{handle}.atom' },
  {
    key: 'blog',
    main: '{scheme}://{host}/blogs/{handle}{/tail*}',
    checks: { handle: dotlessRegex },
  },
])

export const shopifyFeeds = defineFeedUrls('shopify', feeds, { hosts, checks })

export const shopifyPages = definePageUrls(pages, { hosts, checks })

export const shopify = definePlatform({
  hosts,
  feeds: shopifyFeeds,
  pages: shopifyPages,
})
