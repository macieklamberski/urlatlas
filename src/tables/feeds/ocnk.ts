import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/ocnk.js'

// A shop on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'products', main: '{scheme}://{host}/rss/rss.php', format: 'rdf' }])

export const ocnk = defineFeedUrls('ocnk', feeds, { hosts })
