import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { wordRegex } from '../utils/urls.js'

const hosts = { exact: ['theduckwebcomics.com', 'www.theduckwebcomics.com'] }

const feeds = defineFeedUrls(
  'duck-webcomics',
  [{ key: 'comic', main: '{scheme}://{host}/{comic}/rss/' }],
  {
    hosts: { exact: hosts.exact },
    // A comic name is letters, digits and underscores, so favicon.ico is no comic.
    checks: { comic: wordRegex },
  },
)

export const duckWebcomics = {
  hosts,
  feeds,
} satisfies Platform
