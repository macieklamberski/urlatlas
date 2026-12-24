import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/duckWebcomics.js'

// The site answers a comic in any case, as `/Mangaijin/rss/` and `/mangaijin/rss/`, with the same
// entries.
const feeds = feedRows([{ key: 'comic', main: '{scheme}://{host}/{comic}/rss/' }])

export const duckWebcomics = defineFeedUrls('duck-webcomics', feeds, {
  hosts,
  lenient: { valueCase: ['comic'], trailingSlash: true },
  checks,
})
