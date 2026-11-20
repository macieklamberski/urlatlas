import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['ghost.io'] }

// A private site serves its feed under a 30-character hex token in place of a collection name.
const privateTokenRegex = /^[\da-f]{30}$/i

const checks = { token: privateTokenRegex }

const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/rss/' },
  { key: 'author', main: '{scheme}://{host}/author/{author}/rss/' },
  { key: 'blog', main: '{scheme}://{host}/rss/' },
  // No page gives the token, so this row only claims the feed.
  { key: 'private', main: '{scheme}://{host}/{token}/rss/' },
  // A collection a site's routes define, as `/archive/`, which a page path cannot tell apart from
  // a post, so `resolve` never builds it.
  { key: 'collection', main: '{scheme}://{host}/{collection}/rss/' },
])

// Every other page of a site, a post included, is a page of the blog.
const pages = pageRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/{*}' },
  { key: 'author', main: '{scheme}://{host}/author/{author}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const ghost = {
  hosts,
  feeds: defineFeedUrls('ghost', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
