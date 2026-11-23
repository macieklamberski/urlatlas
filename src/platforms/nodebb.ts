import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// NodeBB is self-hosted and known only by its headers, so nothing in a feed URL names it and the
// table only builds, under the install root the page config names.
const feeds = feedRows([
  { key: 'topic', main: '{root}/topic/{topicId}.rss' },
  { key: 'category', main: '{root}/category/{categoryId}.rss' },
  { key: 'recent', main: '{root}/recent.rss' },
  { key: 'popular', main: '{root}/popular.rss' },
])

// A topic and a category are named by their id, digits, under the forum root. Every other page is
// the forum's.
const pages = pageRows([
  {
    key: 'topic',
    main: '{root}/category/{categoryId}/topic/{topicId}/{*}',
    checks: { categoryId: digitsRegex, topicId: digitsRegex },
  },
  { key: 'topic', main: '{root}/topic/{topicId}/{*}', checks: { topicId: digitsRegex } },
  {
    key: 'category',
    main: '{root}/category/{categoryId}/{*}',
    checks: { categoryId: digitsRegex },
  },
  { key: 'forum', main: '{root}/{*}' },
])

export const nodebb = {
  feeds: defineFeedUrls('nodebb', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
