import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['ghost.io'] }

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
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'author', main: '{scheme}://{host}/author/{author}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const ghostFeeds = defineFeedUrls('ghost', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const ghostPages = definePageUrls(pages, { hosts, checks })

export const ghost = definePlatform({
  hosts,
  feeds: ghostFeeds,
  pages: ghostPages,
})
