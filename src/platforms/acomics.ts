import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['acomics.ru', 'www.acomics.ru'] }

const feeds = [
  { key: 'issues', main: 'https://acomics.ru/~{comic}/rss' },
  { key: 'subscriptions', main: 'https://acomics.ru/-{username}/rss' },
] as const

const pages = [] as const

export const acomics = {
  hosts,
  feeds: defineFeedUrls('acomics', feeds),
  pages: defineUrls(pages),
} satisfies Platform
