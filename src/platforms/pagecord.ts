import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['pagecord.com'] }

const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/feed.rss'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/feed.xml?tag={tag}',
    aliases: ['{scheme}://{host}/feed?tag={tag}', '{scheme}://{host}/feed.rss?tag={tag}'],
  },
])

// A page filtered by `?tag=` links the feed under the same filter.
const pages = pageRows([
  { key: 'tag', main: '{scheme}://{host}/{*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const pagecord = {
  hosts,
  feeds: defineFeedUrls('pagecord', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
