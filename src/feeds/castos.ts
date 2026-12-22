import { checks, hosts } from '../pages/castos.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://feeds.castos.com/{feedId}' },
  // The show site redirects /feed to its feeds.castos.com URL, whose id is not in the show's name.
  { key: 'podcast', main: '{scheme}://{host}/feed' },
])

export const castos = defineFeedUrls('castos', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
