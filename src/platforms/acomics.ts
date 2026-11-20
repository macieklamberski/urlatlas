import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['acomics.ru', 'www.acomics.ru'] }

const feeds = defineFeedUrls('acomics', [
  { key: 'issues', main: 'https://acomics.ru/~{comic}/rss' },
  { key: 'subscriptions', main: 'https://acomics.ru/-{username}/rss' },
])

export const acomics = {
  hosts,
  feeds,
} satisfies Platform
