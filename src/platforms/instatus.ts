import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['instatus.com'] }

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed. A translation's feeds serve the same items as the bare ones.
const feeds = defineFeedUrls(
  'instatus',
  [
    {
      key: 'history',
      main: '{scheme}://{host}/history.rss',
      format: 'rss',
      aliases: ['{scheme}://{host}/{language}/history.rss'],
    },
    {
      key: 'history',
      main: '{scheme}://{host}/history.atom',
      format: 'atom',
      aliases: ['{scheme}://{host}/{language}/history.atom'],
    },
  ],
  {
    hosts,
    checks: { language: isLocale },
  },
)

export const instatus = {
  hosts,
  feeds,
} satisfies Platform
