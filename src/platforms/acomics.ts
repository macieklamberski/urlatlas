import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['acomics.ru', 'www.acomics.ru'] }

const feeds = feedRows([
  { key: 'issues', main: 'https://acomics.ru/~{comic}/rss' },
  { key: 'subscriptions', main: 'https://acomics.ru/-{username}/rss' },
])

const pages = pageRows([
  { key: 'comic', main: 'https://acomics.ru/~{comic}/{*}' },
  { key: 'user', main: 'https://acomics.ru/-{username}/{*}' },
])

export const acomics = {
  hosts,
  feeds: defineFeedUrls('acomics', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
