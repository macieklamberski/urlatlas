import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['a.hatena.ne.jp'] }

// The page links its feeds over http, and the same spelling dedupes against that link.
const feeds = defineFeedUrls('hatena-antenna', [
  { key: 'group', main: 'http://a.hatena.ne.jp/{username}/rss?gid={groupId}' },
  { key: 'antenna', main: 'http://a.hatena.ne.jp/{username}/rss' },
])

export const hatenaAntenna = {
  hosts,
  feeds,
} satisfies Platform
