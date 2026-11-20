import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['buzzsprout.com', 'www.buzzsprout.com'] }

const feeds = defineFeedUrls(
  'buzzsprout',
  [
    {
      key: 'podcast',
      main: 'https://rss.buzzsprout.com/{podcastId}.rss',
      aliases: [
        // Served spellings, which redirect to the one above. Claimed, never built.
        'https://feeds.buzzsprout.com/{podcastId}.rss',
        'https://buzzsprout.com/{podcastId}.rss',
      ],
    },
  ],
  // A podcast id is digits.
  {
    checks: { podcastId: digitsRegex },
  },
)

export const buzzsprout = {
  hosts,
  feeds,
} satisfies Platform
