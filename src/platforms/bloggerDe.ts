import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['blogger.de'] }

// `/topics/{topic}/rss` serves the posts feed unfiltered, while `/rss?topic={topic}` narrows it to
// the topic. `/rss?show=all` adds the comments to the posts.
const feeds = [
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/topics/{topic}/rss'],
  },
  { key: 'posts-comments', main: '{scheme}://{host}/rss?show=all' },
  { key: 'topic', main: '{scheme}://{host}/rss?topic={topic}' },
] as const

const pages = [
  { key: 'topic', main: '{scheme}://{host}/topics/{topic}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const bloggerDe = {
  hosts,
  feeds: defineFeedUrls('blogger-de', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
