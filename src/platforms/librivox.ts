import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['librivox.org'] }

const feeds = defineFeedUrls(
  'librivox',
  [
    // The site's new releases. It needs no value from the page, so `resolve` builds it on every
    // LibriVox page. It goes before the audiobook row, whose placeholder its path also fills.
    { key: 'latest', main: 'https://librivox.org/rss/latest_releases' },
    { key: 'audiobook', main: 'https://librivox.org/rss/{audiobookId}' },
  ],
  // An audiobook id is digits, so a file such as rss/robots.txt is not one.
  {
    checks: { audiobookId: digitsRegex },
  },
)

export const librivox = {
  hosts,
  feeds,
} satisfies Platform
