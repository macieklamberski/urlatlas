import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'gallery', main: '{scheme}://cargocollective.com/gallery/rss' },
  {
    key: 'user',
    main: '{scheme}://cargocollective.com/rss/{user}',
    aliases: ['{scheme}://cargocollective.com/feed-rss.php?url={user}'],
  },
  { key: 'site', main: '{scheme}://{site}.cargo.site/rss' },
  // A site on its own domain is known only by its markers, so its feed is built and never claimed.
  { key: 'site', main: '{scheme}://{host}/rss' },
])

export const cargo = defineFeedUrls('cargo', feeds, {
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
