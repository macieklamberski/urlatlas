import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const feeds = defineFeedUrls(
  'megaphone',
  [{ key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' }],
  // A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
  { checks: { showId: wordOrHyphenRegex } },
)

export const megaphone = {
  feeds,
} satisfies Platform
