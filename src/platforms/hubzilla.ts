import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A hub is self-hosted on any domain, so the table only builds its feed.
const feeds = defineFeedUrls('hubzilla', [{ key: 'channel', main: '{root}/feed/{channel}' }])

export const hubzilla = {
  feeds,
} satisfies Platform
