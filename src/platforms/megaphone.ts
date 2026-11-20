import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
const showIdRegex = /^[\w-]+$/

const feeds = defineFeedUrls(
  'megaphone',
  [{ key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' }],
  {
    checks: { showId: showIdRegex },
  },
)

export const megaphone = {
  feeds,
} satisfies Platform
