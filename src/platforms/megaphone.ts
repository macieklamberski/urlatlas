import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

// A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
const checks = { showId: wordOrHyphenRegex }

const feeds = [{ key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' }] as const

const pages = [] as const

export const megaphone = {
  feeds: defineFeedUrls('megaphone', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
