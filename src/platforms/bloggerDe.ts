import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['blogger.de'] }

// `/topics/{topic}/rss` serves the posts feed unfiltered, while `/rss?topic={topic}` narrows it to
// the topic. `/rss?show=all` adds the comments to the posts.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/topics/{topic}/rss'],
  },
  { key: 'posts-comments', main: '{scheme}://{host}/rss?show=all' },
  { key: 'topic', main: '{scheme}://{host}/rss?topic={topic}' },
])

const pages = pageRows([
  { key: 'topic', main: '{scheme}://{host}/topics/{topic}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const bloggerDe = {
  hosts,
  feeds: defineFeedUrls('blogger-de', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
