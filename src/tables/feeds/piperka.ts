import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'comic', main: '{scheme}://piperka.net/s/rss/{comicId}' }])

export const piperka = defineFeedUrls('piperka', feeds, { lenient: { trailingSlash: true } })
