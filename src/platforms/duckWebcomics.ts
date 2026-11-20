import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['theduckwebcomics.com', 'www.theduckwebcomics.com'] }

// A comic name is letters, digits and underscores, so favicon.ico is no comic.
const comicRegex = /^\w+$/

const feeds = defineFeedUrls(
  'duck-webcomics',
  [{ key: 'comic', main: '{scheme}://{host}/{comic}/rss/' }],
  {
    hosts: { exact: hosts.exact },
    checks: { comic: comicRegex },
  },
)

export const duckWebcomics = {
  hosts,
  feeds,
} satisfies Platform
