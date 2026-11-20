import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['buzzsprout.com', 'www.buzzsprout.com'] }

// A podcast id is digits.
const checks = { podcastId: digitsRegex }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://rss.buzzsprout.com/{podcastId}.rss',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      'https://feeds.buzzsprout.com/{podcastId}.rss',
      'https://buzzsprout.com/{podcastId}.rss',
    ],
  },
])

const pages = pageRows([{ key: 'podcast', main: 'https://www.buzzsprout.com/{podcastId}/{*}' }])

export const buzzsprout = {
  hosts,
  feeds: defineFeedUrls('buzzsprout', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
