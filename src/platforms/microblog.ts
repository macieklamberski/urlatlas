import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['micro.blog'] }

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}/categories/{category}/feed.xml',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/categories/{category}/feed.json',
    format: 'json',
  },
  { key: 'archive', main: '{scheme}://{host}/archive/index.json' },
  { key: 'photos', main: '{scheme}://{host}/photos/index.json' },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    format: 'rss',
    aliases: [
      // replies.xml redirects to feed.xml, so a stored one is the posts feed.
      '{scheme}://{host}/replies.xml',
    ],
  },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
  { key: 'podcast', main: '{scheme}://{host}/podcast.xml', format: 'rss' },
  { key: 'podcast', main: '{scheme}://{host}/podcast.json', format: 'json' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/categories/{category}/{*}' },
  { key: 'archive', main: '{scheme}://{host}/archive/{*}' },
  { key: 'photos', main: '{scheme}://{host}/photos/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const microblog = {
  hosts,
  feeds: defineFeedUrls('microblog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
