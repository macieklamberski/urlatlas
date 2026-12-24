import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A server is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed/{username}' },
  { key: 'comments', main: '{scheme}://{host}/feed/{username}/comments' },
  { key: 'replies', main: '{scheme}://{host}/feed/{username}/replies' },
  { key: 'activity', main: '{scheme}://{host}/feed/{username}/activity' },
])

export const friendica = defineFeedUrls('friendica', feeds, { lenient: { trailingSlash: true } })
