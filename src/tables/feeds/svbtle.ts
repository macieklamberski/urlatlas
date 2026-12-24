import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/svbtle.js'

// A blog on a custom domain is known only by its marker, so its feed is built here but claimed
// only on Svbtle's own domain.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/feed' }])

export const svbtle = defineFeedUrls('svbtle', feeds, { hosts, lenient: { trailingSlash: true } })
