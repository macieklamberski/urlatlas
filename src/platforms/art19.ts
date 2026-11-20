import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['art19.com', 'www.art19.com'] }

// Stored feeds also name a show by its uuid, and the one segment placeholder claims both spellings.
const feeds = defineFeedUrls('art19', [
  { key: 'show', main: 'https://rss.art19.com/{slug}' },
  // A listener's private feed, such as an ad-free one, under a token no page gives.
  { key: 'private', main: 'https://rss.art19.com/alternate_feeds/user/{slug}/{token}' },
])

export const art19 = {
  hosts,
  feeds,
} satisfies Platform
