import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A forum is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'node', main: '{root}/topics/node{node}/feed' },
  { key: 'topics', main: '{root}/topics/feed' },
])

// A node's topics sit under `/topics/node{node}` at any root. Every other page lists all topics.
const pages = pageRows([
  { key: 'node', main: '{root}/topics/node{node}/{*}', checks: { node: digitsRegex } },
  { key: 'topics', main: '{root}/{*}' },
])

export const homeland = {
  feeds: defineFeedUrls('homeland', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
