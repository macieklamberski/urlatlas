import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// Mastodon is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{root}/@{username}.rss' },
  { key: 'replies', main: '{root}/@{username}/with_replies.rss' },
  { key: 'media', main: '{root}/@{username}/media.rss' },
  { key: 'tagged', main: '{root}/@{username}/tagged/{tag}.rss' },
  { key: 'tag', main: '{root}/tags/{tag}.rss' },
])

const pages = pageRows([])

export const mastodon = {
  feeds: defineFeedUrls('mastodon', feeds),
  pages: defineUrls(pages),
} satisfies Platform
