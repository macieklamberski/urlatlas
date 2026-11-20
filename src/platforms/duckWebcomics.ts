import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { wordRegex } from '../utils/urls.js'

const hosts = { exact: ['theduckwebcomics.com', 'www.theduckwebcomics.com'] }

// A comic name is letters, digits and underscores, so favicon.ico is no comic.
const checks = { comic: wordRegex }

const feeds = feedRows([{ key: 'comic', main: '{scheme}://{host}/{comic}/rss/' }])

const pages = pageRows([{ key: 'comic', main: '{scheme}://{host}/{comic}/{*}' }])

export const duckWebcomics = {
  hosts,
  feeds: defineFeedUrls('duck-webcomics', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
