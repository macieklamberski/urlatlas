import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Mastodon is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/@{username}.rss' },
  { key: 'replies', main: '{scheme}://{host}/@{username}/with_replies.rss' },
  { key: 'media', main: '{scheme}://{host}/@{username}/media.rss' },
  { key: 'tagged', main: '{scheme}://{host}/@{username}/tagged/{tag}.rss' },
  { key: 'tag', main: '{scheme}://{host}/tags/{tag}.rss' },
])

export const mastodon = defineFeedUrls('mastodon', feeds)
