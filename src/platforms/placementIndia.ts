import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

// A consultancy site runs on its own domain, so the table only builds its feeds.
const feeds = defineFeedUrls(
  'placement-india',
  [
    { key: 'job-opening', main: '{root}/vacancy_{id}.rss' },
    { key: 'vacancy', main: '{root}/vacancy.rss' },
  ],
  { checks: { id: digitsRegex } },
)

export const placementIndia = {
  feeds,
} satisfies Platform
