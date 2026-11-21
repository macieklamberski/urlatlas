import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A server is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'posts', main: '{root}/feed/{username}' },
  { key: 'comments', main: '{root}/feed/{username}/comments' },
  { key: 'replies', main: '{root}/feed/{username}/replies' },
  { key: 'activity', main: '{root}/feed/{username}/activity' },
])

const pages = pageRows([])

export const friendica = {
  feeds: defineFeedUrls('friendica', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
