import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['bubblelife.com'] }

// A library id is digits, so a word in its place is no feed of the platform.
const checks = { id: digitsRegex }

// A community's posts feed is its first library's feed, so a feed URL reads back as a library. A
// topic feed narrows a library to one topic. The news alert row goes before the library rows,
// whose `{id}` would read its suffixed id.
const feeds = [
  { key: 'topic', main: '{scheme}://{host}/rss?c={id}&t={topic}' },
  { key: 'news-alerts', main: '{scheme}://{host}/rss?c={id},nofriends' },
  { key: 'library', main: '{scheme}://{host}/rss?c={id}' },
  { key: 'posts', main: '{scheme}://{host}/rss?c={id}' },
] as const

const pages = [] as const

export const bubblelife = {
  hosts,
  feeds: defineFeedUrls('bubblelife', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
