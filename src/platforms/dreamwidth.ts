import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['dreamwidth.org'] }

const feeds = [
  { key: 'posts-tag', main: '{scheme}://{host}/data/rss?tag={tag}', format: 'rss' },
  { key: 'posts-tag', main: '{scheme}://{host}/data/atom?tag={tag}', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom' },
] as const

const pages = [] as const

export const dreamwidth = {
  hosts,
  feeds: defineFeedUrls('dreamwidth', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
