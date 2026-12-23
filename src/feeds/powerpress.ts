import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'
import { wordpressQueryParamsRegex } from '../utils/urls.js'

// A site of any domain is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'podcast', main: '{scheme}://{host}{/base*}/feed/podcast/' }])

export const powerpress = defineFeedUrls('powerpress', feeds, {
  lenient: { trailingSlash: true },
  queryParams: wordpressQueryParamsRegex,
})
