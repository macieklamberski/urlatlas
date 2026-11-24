import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['buzzsprout.com', 'www.buzzsprout.com'] }

const feedChecks = { podcastId: digitsRegex }
const pageChecks = feedChecks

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

const pages = pageRows([{ key: 'podcast', main: 'https://www.buzzsprout.com/{podcastId}{/tail*}' }])

export const buzzsprout = {
  hosts,
  feeds: defineFeedUrls('buzzsprout', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
