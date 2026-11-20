import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['newswire.com'] }

const feeds = [
  { key: 'beat', main: '{scheme}://{host}/browse/rss/beat/{beat}' },
  { key: 'news', main: '{scheme}://{host}/browse/rss/news' },
  { key: 'press-releases', main: '{scheme}://{host}/browse/rss/pr' },
  { key: 'social', main: '{scheme}://{host}/browse/rss/social' },
  { key: 'images', main: '{scheme}://{host}/browse/rss/image' },
  { key: 'videos', main: '{scheme}://{host}/browse/rss/video' },
  { key: 'audio', main: '{scheme}://{host}/browse/rss/audio' },
  { key: 'events', main: '{scheme}://{host}/browse/rss/event' },
  // The social posts from one network, which no newsroom page names.
  { key: 'social-network', main: '{scheme}://{host}/browse/rss/social/{network}' },
  { key: 'newsroom', main: '{scheme}://{host}/browse/rss' },
] as const

const pages = [] as const

export const newswire = {
  hosts,
  feeds: defineFeedUrls('newswire', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
