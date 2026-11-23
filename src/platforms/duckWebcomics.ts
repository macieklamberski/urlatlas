import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { wordRegex } from '../utils/urls.js'

const hosts = { exact: ['theduckwebcomics.com', 'www.theduckwebcomics.com'] }

// A comic name is letters, digits and underscores, so favicon.ico is no comic.
const checks = { comic: wordRegex }

const feeds = [{ key: 'comic', main: '{scheme}://{host}/{comic}/rss/' }] as const

const pages = [{ key: 'comic', main: '{scheme}://{host}/{comic}/{*}' }] as const

export const duckWebcomics = {
  hosts,
  feeds: defineFeedUrls('duck-webcomics', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
