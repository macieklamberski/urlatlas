import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// feeds.acast.com serves a show by slug or by id. It stays out of `hosts`, where the first path
// segment would read as the slug.
const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://feeds.acast.com/public/shows/{slug}',
    aliases: [
      // The legacy feed host answers 301 to the show's feed on feeds.acast.com, by its id. A few
      // shows answer 410 there, though feeds.acast.com can still serve the slug.
      '{scheme}://rss.acast.com/{slug}',
    ],
  },
])

export const acast = defineFeedUrls('acast', feeds)
