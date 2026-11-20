import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['serve.podhome.fm'] }

// A feed id is a GUID, with or without hyphens, so `xslsheet`, the stylesheet every feed links
// under /rss/, is no feed.
const feedIdRegex =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[0-9a-f]{32})$/i

const feeds = defineFeedUrls(
  'podhome',
  [{ key: 'podcast', main: 'https://serve.podhome.fm/rss/{feedId}' }],
  {
    checks: { feedId: feedIdRegex },
  },
)

export const podhome = {
  hosts,
  feeds,
} satisfies Platform
