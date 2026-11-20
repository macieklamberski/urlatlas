import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['librivox.org'] }

// An audiobook id is digits, so a file such as rss/robots.txt is not one.
const checks = { audiobookId: digitsRegex }

const feeds = [
  // The site's new releases. It needs no value from the page, so `resolve` builds it on every
  // LibriVox page. It goes before the audiobook row, whose placeholder its path also fills.
  { key: 'latest', main: 'https://librivox.org/rss/latest_releases' },
  { key: 'audiobook', main: 'https://librivox.org/rss/{audiobookId}' },
] as const

const pages = [] as const

export const librivox = {
  hosts,
  feeds: defineFeedUrls('librivox', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
