import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/podcastMirror.js'

// A podcast that left the service redirects to its feed on another host. With a slash at the end
// every address answers 403.
const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://feeds.podcastmirror.com/{folder}/{slug}' },
  { key: 'podcast', main: '{scheme}://feeds.podcastmirror.com/{slug}' },
])

export const podcastMirror = defineFeedUrls('podcast-mirror', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
