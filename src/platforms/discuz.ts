import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A board runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. Discuz! 7 and older serve the same feeds from `rss.php`.
const feeds = defineFeedUrls('discuz', [
  { key: 'board', main: '{root}/forum.php?mod=rss&fid={boardId}&auth=0' },
  { key: 'site', main: '{root}/forum.php?mod=rss' },
])

export const discuz = {
  feeds,
} satisfies Platform
