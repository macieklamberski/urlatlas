import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A forum is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'node', main: '{scheme}://{host}/topics/node{node}/feed' },
  { key: 'topics', main: '{scheme}://{host}/topics/feed' },
  { key: 'user', main: '{scheme}://{host}/{username}/feed' },
])

export const homeland = defineFeedUrls('homeland', feeds)
