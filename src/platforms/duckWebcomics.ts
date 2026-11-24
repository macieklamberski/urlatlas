import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

const hosts = { exact: ['theduckwebcomics.com', 'www.theduckwebcomics.com'] }

// A comic name is letters, digits and underscores, so favicon.ico is no comic.
const feedChecks = { comic: wordRegex }
const pageChecks = feedChecks

const feeds = feedRows([{ key: 'comic', main: '{scheme}://{host}/{comic}/rss/' }])

const pages = pageRows([{ key: 'comic', main: '{scheme}://{host}/{comic}{/tail*}' }])

export const duckWebcomics = {
  hosts,
  feeds: defineFeedUrls('duck-webcomics', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
