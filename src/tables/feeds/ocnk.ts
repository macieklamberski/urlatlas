import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/ocnk.js'

// A shop or a homepage on its own domain is known only by its markers, so its feeds are built but
// not claimed. A shop serves the products feed alone, and a homepage only the feeds of its news and
// its diary, together or one at a time.
const feeds = feedRows([
  { key: 'products', main: '{scheme}://{host}/rss/rss.php', format: 'rdf' },
  { key: 'news', main: '{scheme}://{host}/rss.php?type=news', format: 'rss' },
  { key: 'diary', main: '{scheme}://{host}/rss.php?type=diary', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/rss.php', format: 'rss' },
])

export const ocnk = defineFeedUrls('ocnk', feeds, { hosts })
