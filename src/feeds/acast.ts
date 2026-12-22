import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// feeds.acast.com serves a show by slug or by id. It stays out of `hosts`, where the first path
// segment would read as the slug.
const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://feeds.acast.com/public/shows/{slug}',
    aliases: [
      // The retired feed host answers 410 for every show. Its path holds the same slug.
      '{scheme}://rss.acast.com/{slug}',
    ],
  },
])

export const acast = defineFeedUrls('acast', feeds)
