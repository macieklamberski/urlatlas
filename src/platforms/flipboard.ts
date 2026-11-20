import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

const feeds = defineFeedUrls('flipboard', [
  { key: 'profile', main: 'https://flipboard.com/@{username}.rss' },
  { key: 'magazine', main: 'https://flipboard.com/@{username}/{magazine}.rss' },
  { key: 'topic', main: 'https://flipboard.com/topic/{topic}.rss' },
])

export const flipboard = {
  hosts,
  feeds,
} satisfies Platform
