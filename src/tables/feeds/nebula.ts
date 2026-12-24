import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Originals is also a category, so its row comes before the category row that would read it.
const feeds = feedRows([
  { key: 'videos', main: '{scheme}://rss.nebula.app/video/channels/{slug}.rss' },
  { key: 'videos-plus', main: '{scheme}://rss.nebula.app/video/channels/{slug}.rss?plus=true' },
  { key: 'originals', main: '{scheme}://rss.nebula.app/video/categories/originals.rss' },
  { key: 'category', main: '{scheme}://rss.nebula.app/video/categories/{category}.rss' },
  {
    key: 'category-plus',
    main: '{scheme}://rss.nebula.app/video/categories/{category}.rss?plus=true',
  },
  { key: 'videos-all', main: '{scheme}://rss.nebula.app/video.rss' },
  { key: 'videos-all-plus', main: '{scheme}://rss.nebula.app/video.rss?plus=true' },
  { key: 'channels', main: '{scheme}://rss.nebula.app/video/channels.rss' },
])

export const nebula = defineFeedUrls('nebula', feeds)
