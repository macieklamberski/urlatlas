import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A board is self-hosted on any domain, so the table only builds its feeds.
const feeds = defineFeedUrls('fluxbb', [
  { key: 'forum', main: '{root}/extern.php?action=feed&fid={forumId}&type=atom' },
  { key: 'topic', main: '{root}/extern.php?action=feed&tid={topicId}&type=atom' },
  { key: 'posts', main: '{root}/extern.php?action=feed&type=RSS', format: 'rss' },
  { key: 'posts', main: '{root}/extern.php?action=feed&type=atom', format: 'atom' },
])

export const fluxbb = {
  feeds,
} satisfies Platform
