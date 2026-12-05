import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { exact: ['buzzsprout.com', 'www.buzzsprout.com'] }

export const checks = { podcastId: digitsRegex }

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

export const buzzsprout = definePlatform({
  hosts,
  feeds: defineFeedUrls('buzzsprout', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
})
