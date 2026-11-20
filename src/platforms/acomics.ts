import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['acomics.ru', 'www.acomics.ru'] }

const feeds = [
  { key: 'issues', main: 'https://acomics.ru/~{comic}/rss' },
  { key: 'subscriptions', main: 'https://acomics.ru/-{username}/rss' },
] as const

const pages = [
  { key: 'comic', main: 'https://acomics.ru/~{comic}/{*}' },
  { key: 'user', main: 'https://acomics.ru/-{username}/{*}' },
] as const

export const acomics = {
  hosts,
  feeds: defineFeedUrls('acomics', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
