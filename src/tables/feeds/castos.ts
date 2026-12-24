import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/castos.js'

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://feeds.castos.com/{feedId}' },
  // The show site redirects /feed to its feeds.castos.com URL, whose id is not in the show's name.
  { key: 'podcast', main: '{scheme}://{host}/feed' },
])

// A private show's feed carries the listener's key as `uuid`, so a main URL keeps no parameter.
export const castos = defineFeedUrls('castos', feeds, {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
})
